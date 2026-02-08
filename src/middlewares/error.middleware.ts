import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../shared/errors/AppError';
import { logger } from '../config/logger';

/**
 * Global error handling middleware.
 */
export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ZodError) {
    logger.warn({ err }, 'Validation error');
    return res.status(400).json({
      message: 'Validation error',
      errors: err.issues.map(e => ({
        field: e.path.join('.'),
        message: e.message
      }))
    });
  }

  if (err instanceof AppError) {
    logger.warn({ err }, 'Application error');
    return res.status(err.statusCode).json({
      message: err.message
    });
  }

  // Unexpected / internal error
  logger.error({ err }, 'Unexpected internal error');

  return res.status(500).json({
    message: 'Internal server error'
  });
}