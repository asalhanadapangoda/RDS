import createApp from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import env from './config/env.js';
import logger from './config/logger.js';

const app = createApp();

async function start() {
  try {
    await connectDatabase();
    const server = app.listen(env.PORT, () => {
      logger.info({ port: env.PORT, env: env.NODE_ENV }, 'RDS Group API listening');
    });

    const shutdown = async (signal) => {
      logger.info({ signal }, 'Graceful shutdown initiated');
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    logger.fatal({ err }, 'Failed to start API server');
    process.exit(1);
  }
}

if (!env.isTest) {
  start();
}

export default app;
