import { Request, Response } from 'express';
import mongoose from 'mongoose';

/**
 * Returns application health status.
 */
export class HealthController {
    async check(_req: Request, res: Response) {
      const mongoState = mongoose.connection.readyState;
  
      const isMongoUp = mongoState === 1;
  
      return res.status(isMongoUp ? 200 : 503).json({
        status: isMongoUp ? 'ok' : 'degraded',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        dependencies: {
          mongodb: isMongoUp ? 'up' : 'down'
        }
      });
    }
  }