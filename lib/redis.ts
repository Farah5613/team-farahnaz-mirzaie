import Redis from 'ioredis';

const globalForRedis = global as unknown as { redis: Redis };

export const redis =
  globalForRedis.redis ||
  new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
    lazyConnect: true,
    maxRetriesPerRequest: 0,
    enableOfflineQueue: false,
  });

redis.on('error', () => {
  // در صورت نبود Redis خطا نادیده گرفته می‌شود
});

if (process.env.NODE_ENV !== 'production') globalForRedis.redis = redis;