import { Router } from 'express';
import authRoutes from './auth.routes';
import { supplierRoutes } from './supplier.routes';
import metricsRoutes from './metrics.routes';
import { healthRoutes } from './health.routes';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/supplier', supplierRoutes);
routes.use('/metrics', metricsRoutes);
routes.use('/health', healthRoutes);