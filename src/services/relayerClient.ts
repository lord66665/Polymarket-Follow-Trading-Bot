import { RelayClient, OperationType, SafeTransaction, RelayerTransactionResponse } from '@polymarket/builder-relayer-client';
import { ENV } from '../config/env';
import { getSigner } from './provider';
import { logger } from '../utils/logger';
import { getBuilderConfig } from './builderConfig';

let relayClient: RelayClient | null = null;

const buildRelayClient = () => {
  const builderConfig = getBuilderConfig();
  const signer = getSigner();
  logger.info('初始化 Polymarket Relayer 客户端');
  return new RelayClient(ENV.relayerUrl, 137, signer, builderConfig);
};

export const getRelayClient = () => {
  if (!relayClient) {
    relayClient = buildRelayClient();
  }
  return relayClient;
};

export { OperationType, SafeTransaction, RelayerTransactionResponse };
