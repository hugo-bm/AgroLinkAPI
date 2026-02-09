import dotenv from 'dotenv';

dotenv.config();

class Env {
  public readonly nodeEnv = process.env.NODE_ENV || 'development';
  public readonly port = Number(process.env.PORT || 3000);
  public readonly hostname = process.env.HOSTNAME || "0.0.0.0";
  public readonly mongoUri = process.env.MONGO_URI as string;

  public readonly jwtSecret = process.env.JWT_SECRET as string;
  public readonly jwtExpiresIn = process.env.JWT_EXPIRES_IN as string;
  public readonly jwtRefreshSecret = process.env.JWT_REFRESH_SECRET as string;
  public readonly jwtRefreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN as string;

  public readonly bcryptSaltRounds = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

  public readonly logLevel = process.env.LOG_LEVEL || 'info';

  private static instance: Env;

  private constructor() {}

  static getInstance(): Env {
    if (!Env.instance) {
      Env.instance = new Env();
    }
    return Env.instance;
  }
}

export const env = Env.getInstance();