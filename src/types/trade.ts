export type TradeAction = 'BUY' | 'SELL' | 'REDEEM';

export interface TradeSignal {
  targetWallet: string;
  action: TradeAction;
  marketId: string;
  tokenId: string;
  price: number;
  size: number;
  usdcSize: number;
  txHash?: string;
  timestamp: number;
  outcomeIndex?: number;
  title?: string;
  outcome?: string;
}

export interface CopyInstruction extends TradeSignal {
  normalizedSize: number;
}
