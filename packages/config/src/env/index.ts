import { z } from 'zod';
import { DEFAULTS } from '../constants/index.js';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.string().default(DEFAULTS.LOG_LEVEL),
  SIM_TICK_MS: z.coerce.number().int().positive().default(DEFAULTS.SIM_TICK_MS),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  SIM_WS_PORT: z.coerce.number().int().positive().default(DEFAULTS.SIM_WS_PORT),
  SIM_HTTP_PORT: z.coerce.number().int().positive().default(DEFAULTS.SIM_HTTP_PORT)
});

export type AppEnv = z.infer<typeof envSchema>;

export const parseEnv = (input: Record<string, string | undefined>): AppEnv => {
  return envSchema.parse(input);
};
