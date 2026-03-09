import { Queue } from 'bullmq';

const redisConnection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
};

export const emailQueue = new Queue('emailQueue', {
  connection: redisConnection
});

export const addEmailJob = async (email: string, templateId: string, data: any) => {
  return await emailQueue.add('sendEmail', { email, templateId, data }, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 }
  });
};
