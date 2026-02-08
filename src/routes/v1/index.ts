import { Router } from 'express';
import authRoutes from './auth.routes';
import { supplierRoutes } from './supplier.routes';

export const v1Routes = Router();

v1Routes.use('/auth', authRoutes);
v1Routes.use('/supplier', supplierRoutes);