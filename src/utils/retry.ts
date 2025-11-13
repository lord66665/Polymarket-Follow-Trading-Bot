import { wait } from './time';

interface RetryOptions {
  retries?: number;
  delayMs?: number;
  onError?: (attempt: number, error: unknown) => void;
}

export const withRetry = async <T>(fn: () => Promise<T>, options: RetryOptions = {}): Promise<T> => {
  const retries = options.retries ?? 3;
  const delayMs = options.delayMs ?? 500;
  let lastError: unknown;

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      options.onError?.(attempt, error);
      if (attempt === retries) {
        break;
      }
      await wait(delayMs * attempt);
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
};
