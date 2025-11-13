import {
  ClobClient,
  OrderBookSummary,
  OrderResponse,
  OrderSummary,
  OrderType,
  Side,
  TickSize,
  getContractConfig
} from '@polymarket/clob-client';
import { BigNumber } from 'ethers';
import { Interface } from 'ethers/lib/utils';
import { ENV } from '../config/env';
import { getClobClient } from '../services/clobClient';
import { getUsdcBalance } from '../services/balance';
import { fetchUserPositions, PolymarketPosition } from '../services/polymarketApi';
import { getRelayClient, OperationType, SafeTransaction } from '../services/relayerClient';
import { CopyInstruction, TradeSignal } from '../types/trade';
import { logger } from '../utils/logger';
import { TradeMonitor } from './tradeMonitor';

const SUPPORTED_TICK_SIZES: TickSize[] = ['0.1', '0.01', '0.001', '0.0001'];

class MarketUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MarketUnavailableError';
  }
}

type NumericOrderLevel = { price: number; size: number };

type OrderPlan = {
  tokenId: string;
  side: Side;
  price: number;
  size: number;
  orderType: OrderType;
  usdcAmount?: number;
};

export class TradeExecutor {
  private client: ClobClient | null = null;
  private positionsCache: { fetchedAt: number; data: PolymarketPosition[] } | null = null;
  private readonly positionCacheTtlMs = 15_000;
  private readonly relayClient = getRelayClient();
  private readonly ctfInterface = new Interface([
    'function redeemPositions(address collateralToken, bytes32 parentCollectionId, bytes32 conditionId, uint[] indexSets)'
  ]);
  private readonly conditionalTokensAddress = getContractConfig(137).conditionalTokens;

  constructor(private readonly monitor: TradeMonitor) {}

  async init() {
    if (!this.client) {
      logger.info('正在初始化 CLOB 客户端');
      this.client = await getClobClient();
    }
    this.monitor.on('trade', (signal) => this.handleSignal(signal));
    this.monitor.on('heartbeat', () => {});
    logger.info('执行器已准备就绪');
  }

  private async handleSignal(signal: TradeSignal) {
    logger.info('收到新的跟单信号', { signal });
    const instruction = await this.buildInstruction(signal);
    if (!instruction) return;
    await this.executeInstruction(instruction);
  }

  private async buildInstruction(signal: TradeSignal): Promise<CopyInstruction | null> {
    if (signal.action === 'REDEEM') {
      return {
        ...signal,
        normalizedSize: 0
      };
    }

    const balance = await getUsdcBalance();
    if (balance <= 0) {
      logger.warn('可用余额不足，忽略信号');
      return null;
    }
    const ratio = Math.min(Math.max(ENV.orderBalanceRatio, 0), 1);
    const normalized = Math.max(balance * ratio, 0);
    if (normalized < ENV.minTradeUsdc) {
      logger.warn('换算后的跟单金额低于最小阈值，自动跳过', {
        normalized,
        minTradeUsdc: ENV.minTradeUsdc,
        tokenId: signal.tokenId
      });
      return null;
    }
    return {
      ...signal,
      normalizedSize: normalized
    };
  }

  private async executeInstruction(instruction: CopyInstruction) {
    try {
      if (instruction.action === 'BUY') {
        await this.executeBuy(instruction);
      } else if (instruction.action === 'SELL') {
        await this.executeSell(instruction);
      } else {
        await this.executeRedeem(instruction);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.warn('下单失败，已跳过当前信号', {
        action: instruction.action,
        tokenId: instruction.tokenId,
        error: message
      });
    }
  }

  private async executeBuy(instruction: CopyInstruction) {
    const client = await this.getClient();
    const orderBook = await this.loadOrderBookOrSkip(client, instruction.tokenId);
    if (!orderBook) {
      return;
    }
    const bestAsk = this.pickBestLevel(orderBook.asks, 'ASK');
    if (!bestAsk) {
      throw new Error('未找到可用卖盘');
    }

    if (!this.isSlippageAcceptable(bestAsk.price, instruction.price)) {
      throw new Error('买入滑点超过限制');
    }
    const availableUsdc = bestAsk.price * bestAsk.size;
    const requestUsdc = this.roundUsdc(Math.min(instruction.normalizedSize, availableUsdc));
    if (requestUsdc <= 0) {
      throw new Error('请求买入额度为 0');
    }

    const rawSize = requestUsdc / bestAsk.price;
    const plan = this.buildOrderPlan(orderBook, {
      side: Side.BUY,
      tokenId: instruction.tokenId,
      price: bestAsk.price,
      size: rawSize,
      usdcAmount: requestUsdc
    });
    if (!plan) return;

    const response = await this.submitOrder(client, orderBook, plan);
    if (!response) return;

    logger.info('买单执行成功（官方 SDK）', {
      size: plan.size,
      price: plan.price,
      tokenId: instruction.tokenId,
      orderId: response.orderID
    });
    this.invalidatePositionCache();
  }

  private async executeSell(instruction: CopyInstruction) {
    const client = await this.getClient();
    const myPosition = await this.findMyPosition(instruction.tokenId);
    if (!myPosition || myPosition.size <= 0) {
      throw new Error('没有可卖出的仓位');
    }

    const orderBook = await this.loadOrderBookOrSkip(client, instruction.tokenId);
    if (!orderBook) {
      return;
    }
    const bestBid = this.pickBestLevel(orderBook.bids, 'BID');
    if (!bestBid) {
      throw new Error('未找到可用买盘');
    }
    if (!this.isSlippageAcceptable(bestBid.price, instruction.price)) {
      throw new Error('卖出滑点超过限制');
    }

    const rawSize = Math.min(myPosition.size, bestBid.size);
    const plan = this.buildOrderPlan(orderBook, {
      side: Side.SELL,
      tokenId: instruction.tokenId,
      price: bestBid.price,
      size: rawSize
    });
    if (!plan) return;

    const response = await this.submitOrder(client, orderBook, plan);
    if (!response) return;

    logger.info('卖单执行成功（官方 SDK）', {
      size: plan.size,
      price: plan.price,
      tokenId: instruction.tokenId,
      orderId: response.orderID
    });
    this.invalidatePositionCache();
  }

  private async executeRedeem(instruction: CopyInstruction) {
    if (instruction.outcomeIndex === undefined) {
      logger.warn('无法赎回，缺少 outcomeIndex', {
        tokenId: instruction.tokenId,
        marketId: instruction.marketId
      });
      return;
    }
    const myPosition = await this.findMyPosition(instruction.tokenId);
    if (!myPosition || myPosition.size <= 0) {
      logger.warn('未持有可赎回仓位，跳过', {
        tokenId: instruction.tokenId
      });
      return;
    }
    const indexSet = this.getIndexSet(instruction.outcomeIndex);
    if (!indexSet) {
      logger.warn('无法计算 indexSet，赎回失败', {
        outcomeIndex: instruction.outcomeIndex
      });
      return;
    }
    try {
      const data = this.ctfInterface.encodeFunctionData('redeemPositions', [
        ENV.usdcContract,
        BigNumber.from(0).toHexString(),
        instruction.marketId,
        [indexSet.toString()]
      ]);

      const safeTx: SafeTransaction = {
        to: this.conditionalTokensAddress,
        operation: OperationType.Call,
        data,
        value: '0'
      };

      const response = await this.relayClient.execute([safeTx], `Redeem ${instruction.marketId}`);
      const result = await response.wait();
      if (!result) {
        throw new Error('Relayer 未返回成功结果');
      }
      logger.info('赎回完成（由 Relayer 执行）', {
        marketId: instruction.marketId,
        tokenId: instruction.tokenId,
        txHash: result.transactionHash
      });
      this.invalidatePositionCache();
    } catch (error) {
      throw new Error(`赎回失败: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private async findMyPosition(tokenId: string) {
    const positions = await this.getMyPositions();
    return positions.find((pos) => pos.asset === tokenId || pos.conditionId === tokenId);
  }

  private getIndexSet(outcomeIndex?: number) {
    if (outcomeIndex === undefined || outcomeIndex < 0) {
      return null;
    }
    return BigNumber.from(1).shl(outcomeIndex);
  }

  private async getMyPositions() {
    if (this.positionsCache && Date.now() - this.positionsCache.fetchedAt < this.positionCacheTtlMs) {
      return this.positionsCache.data;
    }
    const data = await fetchUserPositions(ENV.proxyWallet);
    this.positionsCache = { data, fetchedAt: Date.now() };
    return data;
  }

  private invalidatePositionCache() {
    this.positionsCache = null;
  }

  private async getClient() {
    if (!this.client) {
      this.client = await getClobClient();
    }
    return this.client;
  }

  private async loadOrderBookOrSkip(client: ClobClient, tokenId: string) {
    try {
      return await client.getOrderBook(tokenId);
    } catch (error) {
      return this.handleMarketUnavailable(tokenId, this.normalizeMarketError(error), 'orderBook');
    }
  }

  private pickBestLevel(levels: OrderSummary[] | undefined, mode: 'ASK' | 'BID'): NumericOrderLevel | null {
    if (!levels || levels.length === 0) return null;
    const normalized = levels
      .map((level) => ({
        price: Number(level.price),
        size: Number(level.size)
      }))
      .filter((level) => Number.isFinite(level.price) && Number.isFinite(level.size) && level.price > 0 && level.size > 0);
    if (normalized.length === 0) return null;
    normalized.sort((a, b) => (mode === 'ASK' ? a.price - b.price : b.price - a.price));
    return normalized[0] ?? null;
  }

  private isSlippageAcceptable(bookPrice: number, referencePrice: number) {
    if (ENV.maxSlippage <= 0) return true;
    if (referencePrice <= 0) return true;
    const diffRatio = Math.abs(bookPrice - referencePrice) / referencePrice;
    return diffRatio <= Math.max(ENV.maxSlippage, 0);
  }

  private buildOrderPlan(orderBook: OrderBookSummary, options: { side: Side; tokenId: string; price: number; size: number; usdcAmount?: number }): OrderPlan | null {
    const size = this.roundSize(options.size);
    if (size <= 0) {
      throw new Error('换算后下单手数为 0');
    }
    const minSize = this.resolveMinOrderSize(orderBook);
    if (minSize > 0 && size < minSize) {
      throw new Error(`下单手数 ${size} 低于市场最小值 ${minSize}`);
    }
    const tickSize = this.resolveTickSize(orderBook, options.tokenId);
    const snappedPrice = this.snapToTick(options.price, tickSize);
    return {
      tokenId: options.tokenId,
      side: options.side,
      price: snappedPrice,
      size,
      orderType: OrderType.FAK,
      usdcAmount: options.usdcAmount
    };
  }

  private async submitOrder(client: ClobClient, orderBook: OrderBookSummary, plan: OrderPlan) {
    try {
      const tickSize = this.resolveTickSize(orderBook, plan.tokenId);
      const options = { tickSize, negRisk: Boolean(orderBook.neg_risk) };
      const signedOrder =
        plan.side === Side.BUY
          ? await client.createMarketOrder(
              {
                side: Side.BUY,
                tokenID: plan.tokenId,
                amount: this.roundUsdc(plan.usdcAmount ?? plan.price * plan.size),
                price: plan.price
              },
              options
            )
          : await client.createMarketOrder(
              {
                side: Side.SELL,
                tokenID: plan.tokenId,
                amount: plan.size,
                price: plan.price
              },
              options
            );
      const response: OrderResponse = await client.postOrder(signedOrder, plan.orderType);
      if (!response?.success) {
        throw new Error(`CLOB 返回失败: ${JSON.stringify(response)}`);
      }
      return response;
    } catch (error) {
      return this.handleMarketUnavailable(plan.tokenId, this.normalizeMarketError(error), 'postOrder');
    }
  }

  private resolveTickSize(orderBook: OrderBookSummary, tokenId?: string): TickSize {
    const tick = orderBook.tick_size as TickSize | undefined;
    if (tick && SUPPORTED_TICK_SIZES.includes(tick)) {
      return tick;
    }
    if (tick) {
      logger.warn('订单簿返回未知 tick_size，使用 0.001 兜底', {
        tokenId: tokenId || 'unknown',
        tickSize: tick
      });
    }
    return '0.001';
  }

  private resolveMinOrderSize(orderBook: OrderBookSummary) {
    const raw = orderBook.min_order_size;
    if (typeof raw === 'string') {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
    return 0;
  }

  private snapToTick(price: number, tickSize: TickSize) {
    const step = Number(tickSize);
    const precision = this.countDecimals(step);
    const snapped = Math.round(price / step) * step;
    return Number(snapped.toFixed(Math.max(precision, 1)));
  }

  private roundSize(size: number) {
    return Number(size.toFixed(4));
  }

  private roundUsdc(amount: number) {
    return Number(amount.toFixed(2));
  }

  private countDecimals(value: number) {
    if (!Number.isFinite(value)) return 0;
    const parts = value.toString().split('.');
    return parts[1]?.length ?? 0;
  }

  private handleMarketUnavailable(tokenId: string, error: unknown, stage: string) {
    if (error instanceof MarketUnavailableError) {
      logger.warn('市场不可用，自动跳过信号', {
        tokenId,
        stage,
        reason: error.message
      });
      return null;
    }
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(String(error));
  }

  private normalizeMarketError(error: unknown) {
    if (error instanceof MarketUnavailableError) return error;
    const message = this.extractErrorMessage(error);
    if (this.isMarketUnavailableMessage(message)) {
      return new MarketUnavailableError(message);
    }
    return error instanceof Error ? error : new Error(message);
  }

  private extractErrorMessage(error: unknown) {
    if (!error) return 'Unknown error';
    if (error instanceof Error) return error.message;
    if (typeof error === 'object') {
      const maybe = (error as Record<string, unknown>).error || (error as Record<string, unknown>).message;
      if (typeof maybe === 'string') return maybe;
      try {
        return JSON.stringify(error);
      } catch {
        return String(error);
      }
    }
    return String(error);
  }

  private isMarketUnavailableMessage(message: string) {
    const normalized = message.toLowerCase();
    return (
      normalized.includes('404') ||
      normalized.includes('not found') ||
      normalized.includes('market closed') ||
      normalized.includes('market unavailable') ||
      normalized.includes('first argument must be of type string') ||
      normalized.includes('cannot read properties of undefined')
    );
  }
}
