import fs from 'fs/promises';
import path from 'path';
import { logger } from '../utils/logger';

interface WalletState {
  lastTimestamp: number;
  processedTx: string[];
  skipHistoryPending?: boolean;
}

interface PersistentState {
  wallets: Record<string, WalletState>;
}

const STATE_DIR = path.resolve(process.cwd(), 'state');
const STATE_FILE = path.join(STATE_DIR, 'state.json');
const MAX_TX_CACHE = 500;

let state: PersistentState | null = null;
let initialized = false;

const ensureDir = async () => {
  await fs.mkdir(STATE_DIR, { recursive: true });
};

const readState = async (): Promise<PersistentState> => {
  try {
    const raw = await fs.readFile(STATE_FILE, 'utf-8');
    return JSON.parse(raw) as PersistentState;
  } catch (error) {
    return { wallets: {} };
  }
};

const persistState = async () => {
  if (!state) return;
  await ensureDir();
  await fs.writeFile(STATE_FILE, JSON.stringify(state, null, 2), 'utf-8');
};

const scheduleSave = () => {
  persistState().catch((error) => {
    logger.error('写入本地状态文件失败', { error: error instanceof Error ? error.message : error });
  });
};

const ensureWalletState = (wallet: string): WalletState => {
  if (!state) {
    throw new Error('stateStore 尚未初始化');
  }
  if (!state.wallets[wallet]) {
    state.wallets[wallet] = { lastTimestamp: 0, processedTx: [] };
  }
  return state.wallets[wallet];
};

export const stateStore = {
  async prepare(wallets: string[], skipHistory: boolean) {
    if (!initialized) {
      state = await readState();
      initialized = true;
    }
    const now = Math.floor(Date.now() / 1000);
    wallets.forEach((wallet) => {
      const walletState = ensureWalletState(wallet);
      if (skipHistory && walletState.lastTimestamp === 0) {
        walletState.lastTimestamp = now;
        walletState.processedTx = [];
        walletState.skipHistoryPending = true;
        logger.info('首次运行跳过历史记录', { wallet, lastTimestamp: now });
      }
    });
    scheduleSave();
  },

  getLastTimestamp(wallet: string) {
    return ensureWalletState(wallet).lastTimestamp;
  },

  updateLastTimestamp(wallet: string, timestamp: number) {
    const walletState = ensureWalletState(wallet);
    if (timestamp <= walletState.lastTimestamp) return;
    walletState.lastTimestamp = timestamp;
    scheduleSave();
  },

  getProcessedHashes(wallet: string) {
    return [...ensureWalletState(wallet).processedTx];
  },

  hasProcessed(wallet: string, hash?: string) {
    if (!hash) return false;
    return ensureWalletState(wallet).processedTx.includes(hash);
  },

  markProcessed(wallet: string, hash?: string) {
    if (!hash) return;
    const walletState = ensureWalletState(wallet);
    if (walletState.processedTx.includes(hash)) return;
    walletState.processedTx.push(hash);
    if (walletState.processedTx.length > MAX_TX_CACHE) {
      walletState.processedTx.splice(0, walletState.processedTx.length - MAX_TX_CACHE);
    }
    scheduleSave();
  },

  consumeSkipHistory(wallet: string) {
    const walletState = ensureWalletState(wallet);
    const pending = Boolean(walletState.skipHistoryPending);
    if (pending) {
      walletState.skipHistoryPending = false;
      scheduleSave();
    }
    return pending;
  }
};
