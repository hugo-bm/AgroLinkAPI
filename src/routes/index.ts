import { Router } from 'express';
import metricsRoutes from './metrics.routes';
import { healthRoutes } from './health.routes';
import { v1Routes } from './v1';

export const routes = Router();

routes.use('/api/v1', v1Routes);
routes.use('/metrics', metricsRoutes);
routes.use('/health', healthRoutes);