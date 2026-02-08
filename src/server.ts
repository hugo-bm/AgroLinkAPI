import { app } from './app';
import { env } from './config/env';
import { connectDatabase } from './config/database';
import { logger } from './config/logger';


async function bootstrap() {
  await connectDatabase();

  const server = app.listen(env.port, () => {
    logger.info(`Server running on port ${env.port}`);
  });
  const gracefulShutdown = (signal: NodeJS.Signals) => {
    logger.info(`${signal} received. Shutting down gracefully...`);
    server.close(() => {
      process.exit(0);
    })}
  process.on('SIGTERM', ()=>gracefulShutdown("SIGTERM")); // Used in Kubernetes and Docker.
  process.on('SIGINT', ()=>gracefulShutdown("SIGTERM")); // Triggered by Ctrl+C in terminal applications
}

bootstrap();