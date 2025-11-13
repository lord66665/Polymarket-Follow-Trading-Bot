import { SignatureType } from '@polymarket/order-utils';
import dotenv from 'dotenv';

dotenv.config();

type NumericEnv =
  | 'FETCH_INTERVAL'
  | 'ORDER_RETRY_LIMIT'
  | 'ORDER_BALANCE_RATIO'
  | 'BALANCE_RETRY_LIMIT'
  | 'MIN_TRADE_USDC'
  | 'MAX_SLIPPAGE';

const parseList = (value?: string) =>
  value
    ? value
        .split(',')
        .map((addr) => addr.trim())
        .filter((addr) => addr.length > 0)
    : [];

const dedupeAddresses = (list: string[]) => {
  const seen = new Set<string>();
  const result: string[] = [];
  list.forEach((addr) => {
    const key = addr.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(addr);
    }
  });
  return result;
};

export type EnvConfig = {
  proxyWallet: string;
  privateKey: string;
  rpcUrl: string;
  clobHttpUrl: string;
  clobWsUrl: string;
  dataApiUrl: string;
  usdcContract: string;
  targetWallets: string[];
  blacklistWallets: string[];
  fetchIntervalMs: number;
  orderBalanceRatio: number;
  orderRetryLimit: number;
  balanceRetryLimit: number;
  minTradeUsdc: number;
  maxSlippage: number;
  skipHistoryOnStart: boolean;
  relayerUrl: string;
  builderApiKey: string;
  builderSecret: string;
  builderPassphrase: string;
  signatureType: SignatureType;
};

const requiredStrings: Record<string, string | undefined> = {
  PROXY_WALLET: process.env.PROXY_WALLET,
  PRIVATE_KEY: process.env.PRIVATE_KEY,
  RPC_URL: process.env.RPC_URL,
  CLOB_HTTP_URL: process.env.CLOB_HTTP_URL,
  CLOB_WS_URL: process.env.CLOB_WS_URL,
  TARGET_WALLETS: process.env.TARGET_WALLETS,
  POLY_RELAYER_URL: process.env.POLY_RELAYER_URL,
  POLY_BUILDER_API_KEY: process.env.POLY_BUILDER_API_KEY,
  POLY_BUILDER_SECRET: process.env.POLY_BUILDER_SECRET,
  POLY_BUILDER_PASSPHRASE: process.env.POLY_BUILDER_PASSPHRASE
};

Object.entries(requiredStrings).forEach(([key, value]) => {
  if (!value || value.trim().length === 0) {
    throw new Error(`环境变量 ${key} 未设置`);
  }
});

const defaultStrings: Record<string, string> = {
  DATA_API_URL: 'https://data-api.polymarket.com',
  USDC_CONTRACT_ADDRESS: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174'
};

const ensureNumber = (key: NumericEnv, fallback: number): number => {
  const raw = process.env[key];
  if (!raw) return fallback;
  const parsed = Number(raw);
  if (Number.isNaN(parsed)) {
    throw new Error(`环境变量 ${key} 必须是数字`);
  }
  return parsed;
};

const ensureBoolean = (value: string | undefined, fallback: boolean) => {
  if (value === undefined) return fallback;
  const normalized = value.trim().toLowerCase();
  if (['1', 'true', 'yes', 'y'].includes(normalized)) return true;
  if (['0', 'false', 'no', 'n'].includes(normalized)) return false;
  return fallback;
};

const ensureSignatureType = (): SignatureType => {
  const raw = process.env.SIGNATURE_TYPE ?? '1';
  const parsed = Number(raw);
  if (![0, 1, 2].includes(parsed)) {
    throw new Error('SIGNATURE_TYPE 必须是 0 (EOA) / 1 (POLY_PROXY) / 2 (POLY_GNOSIS_SAFE)');
  }
  return parsed as SignatureType;
};

const parsedTargets = dedupeAddresses(parseList(requiredStrings.TARGET_WALLETS));
const parsedBlacklist = dedupeAddresses(parseList(process.env.BLACKLIST_WALLETS));
const blacklistSet = new Set(parsedBlacklist.map((addr) => addr.toLowerCase()));
const activeTargets = parsedTargets.filter((wallet) => !blacklistSet.has(wallet.toLowerCase()));

if (activeTargets.length === 0) {
  throw new Error('至少需要设置一个 TARGET_WALLETS 地址');
}

export const ENV: EnvConfig = {
  proxyWallet: requiredStrings.PROXY_WALLET!,
  privateKey: requiredStrings.PRIVATE_KEY!,
  rpcUrl: requiredStrings.RPC_URL!,
  clobHttpUrl: requiredStrings.CLOB_HTTP_URL!,
  clobWsUrl: requiredStrings.CLOB_WS_URL!,
  dataApiUrl: process.env.DATA_API_URL || defaultStrings.DATA_API_URL,
  usdcContract: process.env.USDC_CONTRACT_ADDRESS || defaultStrings.USDC_CONTRACT_ADDRESS,
  targetWallets: activeTargets,
  blacklistWallets: parsedBlacklist,
  fetchIntervalMs: ensureNumber('FETCH_INTERVAL', 1000),
  orderBalanceRatio: ensureNumber('ORDER_BALANCE_RATIO', 0.2),
  orderRetryLimit: ensureNumber('ORDER_RETRY_LIMIT', 3),
  balanceRetryLimit: ensureNumber('BALANCE_RETRY_LIMIT', 3),
  minTradeUsdc: ensureNumber('MIN_TRADE_USDC', 5),
  maxSlippage: ensureNumber('MAX_SLIPPAGE', 0.05),
  skipHistoryOnStart: ensureBoolean(process.env.SKIP_HISTORY_ON_START, true),
  relayerUrl: requiredStrings.POLY_RELAYER_URL!,
  builderApiKey: requiredStrings.POLY_BUILDER_API_KEY!,
  builderSecret: requiredStrings.POLY_BUILDER_SECRET!,
  builderPassphrase: requiredStrings.POLY_BUILDER_PASSPHRASE!,
  signatureType: ensureSignatureType()
};
