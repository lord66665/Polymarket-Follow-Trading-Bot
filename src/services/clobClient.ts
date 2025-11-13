import { ClobClient } from '@polymarket/clob-client';
import { ENV } from '../config/env';
import { logger } from '../utils/logger';
import { getSigner } from './provider';
import { getBuilderConfig } from './builderConfig';

const CHAIN_ID = 137;

let cachedClient: ClobClient | null = null;

export const getClobClient = async () => {
  if (cachedClient) return cachedClient;

  const signer = getSigner();
  const host = ENV.clobHttpUrl;
  const builderConfig = getBuilderConfig();
  const bootstrapClient = new ClobClient(
    host,
    CHAIN_ID,
    signer,
    undefined,
    ENV.signatureType,
    ENV.proxyWallet,
    undefined,
    false,
    builderConfig
  );

  logger.info('正在请求 CLOB API Key（createOrDerive）');
  const creds = await bootstrapClient.createOrDeriveApiKey();

  logger.info('API Key 准备完成，启动带 Builder 签名的 CLOB 客户端');
  cachedClient = new ClobClient(
    host,
    CHAIN_ID,
    signer,
    creds,
    ENV.signatureType,
    ENV.proxyWallet,
    undefined,
    false,
    builderConfig
  );
  return cachedClient;
};
