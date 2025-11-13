import { BuilderApiKeyCreds, BuilderConfig } from '@polymarket/builder-signing-sdk';
import { ENV } from '../config/env';

let cachedConfig: BuilderConfig | null = null;

const buildBuilderCreds = (): BuilderApiKeyCreds => ({
  key: ENV.builderApiKey,
  secret: ENV.builderSecret,
  passphrase: ENV.builderPassphrase
});

export const getBuilderConfig = () => {
  if (!cachedConfig) {
    cachedConfig = new BuilderConfig({
      localBuilderCreds: buildBuilderCreds()
    });
  }
  return cachedConfig;
};

export const getBuilderCreds = (): BuilderApiKeyCreds => buildBuilderCreds();
