import axios from 'axios';
import { ENV } from '../config/env';
import { logger } from '../utils/logger';

const client = axios.create({
  baseURL: ENV.dataApiUrl,
  timeout: 10000
});

export interface PolymarketTrade {
  transactionHash: string;
  timestamp: number;
  conditionId: string;
  asset: string;
  price: number;
  size: number;
  usdcSize: number;
  side: 'BUY' | 'SELL' | 'REDEEM';
  type: string;
  title?: string;
  slug?: string;
  eventSlug?: string;
  outcome?: string;
  outcomeIndex?: number;
}

export interface PolymarketPosition {
  asset: string;
  conditionId: string;
  size: number;
  avgPrice?: number;
  currentPrice?: number;
}

const normalizeNumber = (value: unknown): number => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim().length > 0) {
    const parsed = Number(value);
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
  }
  return 0;
};

const normalizeTrade = (raw: any): PolymarketTrade | null => {
  if (!raw) return null;
  const transactionHash = raw.transactionHash || raw.txHash;
  if (!transactionHash) return null;
  const sideValue = (raw.side || raw.type || 'BUY').toString().toUpperCase();
  const normalizedSide: 'BUY' | 'SELL' | 'REDEEM' =
    sideValue === 'SELL' ? 'SELL' : sideValue === 'REDEEM' ? 'REDEEM' : 'BUY';
  return {
    transactionHash,
    timestamp: normalizeNumber(raw.timestamp || raw.time || Date.now()),
    conditionId: raw.conditionId || raw.market || '',
    asset: raw.asset || raw.tokenId || '',
    price: normalizeNumber(raw.price),
    size: normalizeNumber(raw.size),
    usdcSize: normalizeNumber(raw.usdcSize || raw.amount),
    side: normalizedSide,
    type: raw.type || 'TRADE',
    title: raw.title || raw.question || raw.marketTitle,
    slug: raw.slug || raw.marketSlug,
    eventSlug: raw.eventSlug,
    outcome: raw.outcome || raw.outcomeName,
    outcomeIndex: typeof raw.outcomeIndex === 'number' ? raw.outcomeIndex : undefined
  };
};

const normalizePosition = (raw: any): PolymarketPosition | null => {
  if (!raw) return null;
  return {
    asset: raw.asset || raw.tokenId || '',
    conditionId: raw.conditionId || raw.market || '',
    size: normalizeNumber(raw.size),
    avgPrice: normalizeNumber(raw.avgPrice || raw.averagePrice),
    currentPrice: normalizeNumber(raw.curPrice || raw.price)
  };
};

const unwrapList = (payload: any): any[] => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.trades)) return payload.trades;
  if (Array.isArray(payload?.positions)) return payload.positions;
  return [];
};

export const fetchUserTrades = async (wallet: string, limit = 25): Promise<PolymarketTrade[]> => {
  try {
    const params = { user: wallet, limit, sort: 'desc' };
    const { data } = await client.get('/trades', { params });
    return unwrapList(data)
      .map(normalizeTrade)
      .filter((trade): trade is PolymarketTrade => Boolean(trade));
  } catch (error) {
    logger.error('获取用户成交失败', {
      wallet,
      error: error instanceof Error ? error.message : error
    });
    return [];
  }
};

export const fetchUserPositions = async (wallet: string): Promise<PolymarketPosition[]> => {
  try {
    const { data } = await client.get('/positions', { params: { user: wallet } });
    return unwrapList(data)
      .map(normalizePosition)
      .filter((pos): pos is PolymarketPosition => Boolean(pos));
  } catch (error) {
    logger.error('获取用户持仓失败', {
      wallet,
      error: error instanceof Error ? error.message : error
    });
    return [];
  }
};
