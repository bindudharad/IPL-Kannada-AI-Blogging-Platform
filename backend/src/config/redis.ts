import Redis from "ioredis";
import { env } from "./env.js";

const RedisClient = Redis as unknown as new (url: string, options?: Record<string, unknown>) => any;

export const redis = new RedisClient(env.REDIS_URL, {
  maxRetriesPerRequest: null
});
