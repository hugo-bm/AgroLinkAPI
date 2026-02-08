import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../shared/utils/jwt';
import { AppError } from '../shared/errors/AppError';

export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError('Authorization header missing', 401);
  }

  const [, token] = authHeader.split(' ');

  try {
    const payload = verifyAccessToken(token);
    req.user = {
      id: payload.sub as string
    };
    return next();
  } catch {
    throw new AppError('Invalid or expired token', 401);
  }
}