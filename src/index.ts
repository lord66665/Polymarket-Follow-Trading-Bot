import { TradeExecutor } from './core/tradeExecutor';
import { TradeMonitor } from './core/tradeMonitor';
import { ENV } from './config/env';
import { logger } from './utils/logger';
import { stateStore } from './services/stateStore';
import { getUsdcBalance } from './services/balance';

const bootstrap = async () => {
  logger.info('启动跟单机器人', {
    proxyWallet: ENV.proxyWallet,
    targets: ENV.targetWallets,
    blacklist: ENV.blacklistWallets
  });
  const currentBalance = await getUsdcBalance(ENV.proxyWallet);
  logger.info('当前 Proxy 钱包 USDC 余额', {
    proxyWallet: ENV.proxyWallet,
    balance: currentBalance
  });
  await stateStore.prepare(ENV.targetWallets, ENV.skipHistoryOnStart);
  const monitor = new TradeMonitor();
  const executor = new TradeExecutor(monitor);
  monitor.start();
  await executor.init();
};

bootstrap().catch((error) => {
  logger.error('机器人启动失败', { error: error instanceof Error ? error.message : error });
  process.exit(1);
});
