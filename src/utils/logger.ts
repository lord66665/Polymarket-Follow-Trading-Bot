const formatTimestamp = () => new Date().toISOString();

type LogPayload = Record<string, unknown> | undefined;

type Level = 'INFO' | 'WARN' | 'ERROR';

const emit = (level: Level, message: string, payload?: LogPayload) => {
  const base = `[${formatTimestamp()}] [${level}] ${message}`;
  if (!payload || Object.keys(payload).length === 0) {
    return console.log(base);
  }
  console.log(`${base} => ${JSON.stringify(payload)}`);
};

export const logger = {
  info: (message: string, payload?: LogPayload) => emit('INFO', message, payload),
  warn: (message: string, payload?: LogPayload) => emit('WARN', message, payload),
  error: (message: string, payload?: LogPayload) => emit('ERROR', message, payload)
};
