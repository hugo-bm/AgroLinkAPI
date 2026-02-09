import { Router } from 'express';
import { metricsRegistry } from '../../config/metrics';

const router = Router();

/**
 * @openapi
 * /metrics:
 *   get:
 *     tags:
 *       - Observability
 *     summary: Application metrics
 *     description: Exposes Prometheus metrics for monitoring
 *     responses:
 *       200:
 *         description: Prometheus metrics in text format
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 */
router.get('/', async (_req, res) => {
  res.set('Content-Type', metricsRegistry.contentType);
  res.end(await metricsRegistry.metrics());
});

export default router;