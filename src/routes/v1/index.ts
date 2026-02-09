import { Router } from 'express';
import authRoutes from './auth.routes';
import { supplierRoutes } from './supplier.routes';
import metricsRoutes from './metrics.routes';
import { healthRoutes } from './health.routes';

export const v1Routes = Router();

v1Routes.use('/auth', authRoutes);
v1Routes.use('/supplier', supplierRoutes);
v1Routes.use('/metrics', metricsRoutes);
v1Routes.use('/health', healthRoutes);