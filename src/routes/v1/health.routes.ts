import { Router } from 'express';
import { HealthController } from '../../controllers/health.controller';

const router = Router();
const controller = new HealthController();

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Service health check
 *     description: Check if the service is running and healthy
 *     responses:
 *       200:
 *         description: Service is healthy
 */
router.get('/', controller.check.bind(controller));

export {router as healthRoutes};