import { ethers } from 'ethers';
import { ENV } from '../config/env';
import { logger } from '../utils/logger';
import { withRetry } from '../utils/retry';
import { getProvider } from './provider';

const USDC_DECIMALS = 6;
const ABI = ['function balanceOf(address owner) view returns (uint256)'];

const provider = getProvider();
const contract = new ethers.Contract(ENV.usdcContract, ABI, provider);

export const getUsdcBalance = async (address = ENV.proxyWallet): Promise<number> => {
  try {
    return await withRetry(
      async () => {
        const raw = await contract.balanceOf(address);
        const formatted = Number(ethers.utils.formatUnits(raw, USDC_DECIMALS));
        return Number.isFinite(formatted) ? formatted : 0;
      },
      {
        retries: ENV.balanceRetryLimit,
        onError: (attempt, error) => {
          logger.warn('查询 USDC 余额失败，稍后重试', {
            address,
            attempt,
            error: error instanceof Error ? error.message : error
          });
        }
      }
    );
  } catch (error) {
    logger.error('多次查询 USDC 余额仍失败', {
      address,
      error: error instanceof Error ? error.message : error
    });
    return 0;
  }
};
