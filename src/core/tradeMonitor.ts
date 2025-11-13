import EventEmitter from 'events';
import { ENV } from '../config/env';
import { TradeSignal, TradeAction } from '../types/trade';
import { wait } from '../utils/time';
import { logger } from '../utils/logger';
import { fetchUserTrades, PolymarketTrade } from '../services/polymarketApi';
import { stateStore } from '../services/stateStore';

interface TradeMonitorEvents {
  trade: (signal: TradeSignal) => void;
  heartbeat: (payload: { target: string; timestamp: number }) => void;
}

type HashTracker = {
  queue: string[];
  set: Set<string>;
};

export class TradeMonitor extends EventEmitter {
  private running = false;
  private lastTimestamp = new Map<string, number>();
  private hashTrackers = new Map<string, HashTracker>();
  private readonly hashCacheLimit = 200;

  constructor(private readonly pollIntervalMs = ENV.fetchIntervalMs) {
    super();
    ENV.targetWallets.forEach((wallet) => {
      this.lastTimestamp.set(wallet, stateStore.getLastTimestamp(wallet));
      const hashes = stateStore.getProcessedHashes(wallet);
      hashes.forEach((hash) => this.rememberHash(wallet, hash));
    });
  }

  start() {
    if (this.running) return;
    this.running = true;
    logger.info(`监控器已启动，将轮询 ${ENV.targetWallets.length} 个地址`, {
      targets: ENV.targetWallets
    });
    this.loop();
  }

  stop() {
    if (!this.running) return;
    logger.warn('监控器收到停止信号');
    this.running = false;
  }

  private async loop() {
    while (this.running) {
      for (const target of ENV.targetWallets) {
        try {
          const trades = await this.fetchLatestTrades(target);
          trades.forEach((trade) => this.emit('trade', trade));
          this.emit('heartbeat', { target, timestamp: Date.now() });
        } catch (error) {
          logger.error('轮询目标地址失败', {
            target,
            error: error instanceof Error ? error.message : error
          });
        }
      }
      await wait(this.pollIntervalMs);
    }
  }

  private async fetchLatestTrades(target: string): Promise<TradeSignal[]> {
    const trades = await fetchUserTrades(target);
    const skipHistoryMode = stateStore.consumeSkipHistory(target);
    if (trades.length === 0) return [];
    if (skipHistoryMode) {
      this.bootstrapHistorySnapshot(target, trades);
      return [];
    }

    const tracker = this.ensureHashTracker(target);
    const threshold = this.lastTimestamp.get(target) ?? 0;

    const freshTrades = trades
      .filter((trade) => trade.type === 'TRADE' || trade.type === 'REDEEM')
      .filter((trade) => {
        if (trade.timestamp > threshold) return true;
        if (trade.timestamp === threshold && trade.transactionHash && !tracker.set.has(trade.transactionHash)) {
          return true;
        }
        return false;
      })
      .sort((a, b) => a.timestamp - b.timestamp);

    if (freshTrades.length === 0) return [];

    const newestTimestamp = freshTrades[freshTrades.length - 1]!.timestamp;
    const updatedTimestamp = Math.max(threshold, newestTimestamp);
    this.lastTimestamp.set(target, updatedTimestamp);
    stateStore.updateLastTimestamp(target, updatedTimestamp);
    freshTrades.forEach((trade) => {
      this.rememberHash(target, trade.transactionHash);
      stateStore.markProcessed(target, trade.transactionHash);
    });

    return freshTrades.map((trade) => this.toTradeSignal(target, trade));
  }

  private ensureHashTracker(wallet: string): HashTracker {
    let tracker = this.hashTrackers.get(wallet);
    if (!tracker) {
      tracker = { queue: [], set: new Set<string>() };
      this.hashTrackers.set(wallet, tracker);
    }
    return tracker;
  }

  private rememberHash(wallet: string, hash?: string) {
    if (!hash) return;
    const tracker = this.ensureHashTracker(wallet);
    if (tracker.set.has(hash)) return;
    tracker.set.add(hash);
    tracker.queue.push(hash);
    if (tracker.queue.length > this.hashCacheLimit) {
      const removed = tracker.queue.shift();
      if (removed) {
        tracker.set.delete(removed);
      }
    }
  }

  private bootstrapHistorySnapshot(target: string, trades: PolymarketTrade[]) {
    if (trades.length === 0) return;
    const baseline = this.lastTimestamp.get(target) ?? 0;
    const newest = trades.reduce((max, current) => Math.max(max, current.timestamp || 0), baseline);
    this.lastTimestamp.set(target, newest);
    stateStore.updateLastTimestamp(target, newest);
    trades.forEach((trade) => {
      this.rememberHash(target, trade.transactionHash);
      stateStore.markProcessed(target, trade.transactionHash);
    });
    logger.info('首次运行跳过历史成交', { target, skipped: trades.length, appliedTimestamp: newest });
  }

  private toTradeSignal(target: string, trade: PolymarketTrade): TradeSignal {
    const action: TradeAction = trade.side === 'SELL' ? 'SELL' : trade.side === 'REDEEM' ? 'REDEEM' : 'BUY';
    return {
      targetWallet: target,
      action,
      marketId: trade.conditionId,
      tokenId: trade.asset,
      price: trade.price,
      size: trade.size,
      usdcSize: trade.usdcSize,
      txHash: trade.transactionHash,
      timestamp: trade.timestamp,
      outcomeIndex: trade.outcomeIndex,
      title: trade.title,
      outcome: trade.outcome
    };
  }
}

export interface TradeMonitor {
  on<U extends keyof TradeMonitorEvents>(event: U, listener: TradeMonitorEvents[U]): this;
  emit<U extends keyof TradeMonitorEvents>(event: U, ...args: Parameters<TradeMonitorEvents[U]>): boolean;
}
