import { Router } from 'express';
import authRoutes from './auth.routes';
import { supplierRoutes } from './supplier.routes';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/supplier', supplierRoutes);