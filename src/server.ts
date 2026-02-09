import { app } from './app';
import { env } from './config/env';
import { connectDatabase, disconnectDatabase } from './config/database';
import { logger } from './config/logger';


async function bootstrap() {
  await connectDatabase();

  const server = app.listen(env.port,env.hostname, () => {
    logger.info(`Server running on port ${env.port}`);
  });
  const gracefulShutdown = (signal: NodeJS.Signals) => {
    logger.info(`${signal} received. Shutting down gracefully...`);
    server.close( async() => {
      logger.info('HTTP server closed');
      try {
        await disconnectDatabase();
        process.exit(0);
      } catch (err) {
        logger.error({ err }, 'Error during shutdown');
        process.exit(1);
      }
    })}
    
  process.on('SIGTERM', ()=>gracefulShutdown("SIGTERM")); // Used in Kubernetes and Docker.
  process.on('SIGINT', ()=>gracefulShutdown("SIGTERM")); // Triggered by Ctrl+C in terminal applications
}

bootstrap();