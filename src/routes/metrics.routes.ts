import { Router } from 'express';
import { metricsRegistry } from '../config/metrics';

const router = Router();

router.get('/', async (_req, res) => {
  res.set('Content-Type', metricsRegistry.contentType);
  res.end(await metricsRegistry.metrics());
});

export default router;