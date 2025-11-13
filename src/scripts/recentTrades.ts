import { ENV } from '../config/env';
import { fetchUserTrades, PolymarketTrade } from '../services/polymarketApi';
import { logger } from '../utils/logger';

const formatUsdc = (value: number) => Number(value).toFixed(2);
const formatSize = (value: number) => Number(value).toFixed(4);

const describeTrade = (trade: PolymarketTrade, index: number) => {
  const usdc = trade.usdcSize && trade.usdcSize > 0 ? formatUsdc(trade.usdcSize) : formatUsdc(trade.price * trade.size);
  const action = trade.side === 'SELL' ? '卖出' : trade.side === 'REDEEM' ? '赎回' : '买入';
  const title = trade.title ? `「${trade.title}」` : '';
  const outcome = trade.outcome ? `（${trade.outcome}）` : '';
  return `${index + 1}. [${action}] ${title}${outcome} 价格 ${trade.price.toFixed(4)} ，份额 ${formatSize(trade.size)} ，USDC 约 ${usdc} ，市场 ${trade.conditionId} ，token ${trade.asset} ，时间 ${new Date(trade.timestamp * 1000).toLocaleString()}`;
};

const run = async () => {
  logger.info('开始抓取目标钱包最近 10 笔成交（含买卖）');
  for (const wallet of ENV.targetWallets) {
    logger.info(`钱包 ${wallet} 最新 10 笔交易：`);
    const trades = await fetchUserTrades(wallet, 50);
    if (trades.length === 0) {
      logger.warn('该钱包暂时没有记录', { wallet });
      continue;
    }
    trades.slice(0, 10).forEach((trade, index) => {
      console.log(describeTrade(trade, index));
    });
  }
};

run()
  .then(() => {
    logger.info('抓取完成');
  })
  .catch((error) => {
    logger.error('脚本执行失败', { error: error instanceof Error ? error.message : error });
    process.exit(1);
  });
