import dotenv from 'dotenv';
import { z } from 'zod';
import ms from 'ms';

dotenv.config();

/**
 * Custom validator for duration strings (e.g. 1h, 15m, 7d)
 */
const durationSchema = z
  .string()
  .refine((value) => {
    const parsed = ms(value as ms.StringValue);
    return typeof parsed === 'number' && parsed > 0;
  }, {
    message: 'Invalid duration format. Use values like 15m, 1h, 7d'
  });

  /**
 * Environment variables schema
 */
const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  PORT: z
    .string()
    .transform(Number)
    .refine((port) => port > 0 && port < 65536, {
      message: 'PORT must be a valid TCP port'
    })
    .default(3000),

  HOSTNAME: z.string().default('0.0.0.0'),

  MONGO_URI: z
    .string()
    .url('MONGO_URI must be a valid URI'),

  JWT_SECRET: z.string().min(10, 'JWT_SECRET must have at least 10 characters'),

  JWT_EXPIRES_IN: durationSchema,

  JWT_REFRESH_SECRET: z.string().min(10, 'JWT_REFRESH_SECRET must have at least 10 characters'),

  JWT_REFRESH_EXPIRES_IN: durationSchema,

  BCRYPT_SALT_ROUNDS: z
    .string()
    .transform(Number)
    .refine((value) => value >= 8 && value <= 15, {
      message: 'BCRYPT_SALT_ROUNDS must be between 8 and 15'
    })
    .default(10),

  LOG_LEVEL: z
    .enum(['debug', 'info', 'warn', 'error'])
    .default('info')
});

class Env {
  public readonly nodeEnv: string;
  public readonly port: number;
  public readonly hostname: string;
  public readonly mongoUri: string;

  public readonly jwtSecret: string;
  public readonly jwtExpiresIn: string;
  public readonly jwtRefreshSecret: string;
  public readonly jwtRefreshExpiresIn: string;

  public readonly bcryptSaltRounds: number;
  public readonly logLevel: string;
  private static instance: Env;

  private constructor() {
    const parsed = envSchema.safeParse(process.env);

    if (!parsed.success) {
      console.error('❌ Invalid environment configuration');
      console.error(parsed.error.format());
      process.exit(1);
    }

    const env = parsed.data;

    this.nodeEnv = env.NODE_ENV;
    this.port = env.PORT;
    this.hostname = env.HOSTNAME;
    this.mongoUri = env.MONGO_URI;

    this.jwtSecret = env.JWT_SECRET;
    this.jwtExpiresIn = env.JWT_EXPIRES_IN;
    this.jwtRefreshSecret = env.JWT_REFRESH_SECRET;
    this.jwtRefreshExpiresIn = env.JWT_REFRESH_EXPIRES_IN;

    this.bcryptSaltRounds = env.BCRYPT_SALT_ROUNDS;
    this.logLevel = env.LOG_LEVEL;
  }

  static getInstance(): Env {
    if (!Env.instance) {
      Env.instance = new Env();
    }
    return Env.instance;
  }
}

export const env = Env.getInstance();