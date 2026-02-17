import { config } from 'dotenv';
import { z } from 'zod';

config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  OPENAI_API_KEY: z
    .string()
    .min(1, 'OPENAI_API_KEY is required to call the quiz generation agent'),
  MOCK_OPENAI: z
    .preprocess((value) => {
      if (typeof value === 'boolean') return value;
      if (value === undefined || value === null || value === '') return false;
      return String(value).toLowerCase() === 'true';
    }, z.boolean())
    .optional()
    .default(false),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: process.env.PORT ?? '4000',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? '',
  MOCK_OPENAI: process.env.MOCK_OPENAI,
});
