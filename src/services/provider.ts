import { ethers } from 'ethers';
import { ENV } from '../config/env';

const provider = new ethers.providers.JsonRpcProvider(ENV.rpcUrl);
let signer: ethers.Wallet | null = null;

export const getProvider = () => provider;

export const getSigner = () => {
  if (!signer) {
    signer = new ethers.Wallet(ENV.privateKey, provider);
  }
  return signer;
};
