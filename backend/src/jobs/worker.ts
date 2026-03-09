import { Worker } from 'bullmq';
import { logger } from '../config/logger';

const redisConnection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
};

export const startWorker = () => {
  const worker = new Worker('emailQueue', async job => {
    logger.info(`Processing job ${job.id} of type ${job.name}`);
    logger.info(`Sending email to ${job.data.email}`);
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    logger.info(`Job ${job.id} completed successfully`);
  }, { connection: redisConnection });

  worker.on('failed', (job, err) => {
    logger.error(`Job ${job?.id} failed:`, err);
  });
  
  logger.info('BullMQ worker started successfully');
};
