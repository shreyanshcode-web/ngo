import { Request, Response, NextFunction } from 'express';
import redisClient, { isRedisReady } from '../config/cache';
import NodeCache from 'node-cache';

const fallback = new NodeCache({ stdTTL: 60, checkperiod: 120 });

export function cacheMiddleware(ttlSeconds = 60) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET') return next();

    const key = `cache:${req.originalUrl}`;
    const redisOk = await isRedisReady();

    if (redisOk) {
      try {
        const cached = await redisClient.get(key);
        if (cached) {
          res.setHeader('X-Cache', 'HIT-redis');
          return res.json(JSON.parse(cached));
        }
      } catch (e) {
        // fall through to capture response
      }

      const origJson = res.json.bind(res);
      (res as any).json = (body: any) => {
        redisClient.setex(key, ttlSeconds, JSON.stringify(body)).catch(()=>{});
        res.setHeader('X-Cache', 'MISS-redis');
        return origJson(body);
      };
      return next();
    } else {
      const cached = fallback.get(key);
      if (cached) {
        res.setHeader('X-Cache', 'HIT-mem');
        return res.json(cached);
      }
      const origJson = res.json.bind(res);
      (res as any).json = (body: any) => {
        fallback.set(key, body, ttlSeconds);
        res.setHeader('X-Cache', 'MISS-mem');
        return origJson(body);
      };
      return next();
    }
  };
}
