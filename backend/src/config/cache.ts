import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
export const redisClient = new Redis(redisUrl, {
  lazyConnect: true,
  maxRetriesPerRequest: 1,
  enableOfflineQueue: false,
});
redisClient.on('error', () => {});

export async function isRedisReady(): Promise<boolean> {
  try {
    await redisClient.ping();
    return true;
  } catch (err) {
    return false;
  }
}

export default redisClient;
