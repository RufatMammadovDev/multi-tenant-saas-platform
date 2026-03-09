import 'dotenv/config';
import app from './app';
import { connectDB } from './config/db';
import { connectRedis } from './config/redis';
import { startWorker } from './jobs/worker';
import { logger } from './config/logger';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await connectRedis();
  startWorker();
  
  app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
  });
};

startServer();
