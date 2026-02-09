import { Router } from 'express';
import { v1Routes } from './v1';

export const routes = Router();

routes.use('/api/v1', v1Routes);
