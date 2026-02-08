import express from 'express';

import helmet from 'helmet';
import 'express-async-errors';
import { metricsMiddleware } from './middlewares/metrics.middleware';
import { errorMiddleware } from './middlewares/error.middleware';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import { routes } from './routes';


export const app = express();

app.use(helmet());
app.use(express.json());
app.use(metricsMiddleware);
app.use(errorMiddleware)
app.use(routes);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));