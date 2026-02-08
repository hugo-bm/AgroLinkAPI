import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';


interface TokenPayload {
  sub: string;
  active: boolean;
}

// Performing an explicit cast to resolve the type fault between "string" and "ms.StringValue".
const accessTokenOptions: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn']
  };

// Performing an explicit cast to resolve the type fault between "string" and "ms.StringValue". 
  const refreshTokenOptions: SignOptions = {
    expiresIn: env.jwtRefreshExpiresIn as SignOptions['expiresIn']
  };

export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.jwtSecret, accessTokenOptions);
}

export function generateRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.jwtRefreshSecret, refreshTokenOptions);
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, env.jwtSecret) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, env.jwtRefreshSecret) as TokenPayload;
}