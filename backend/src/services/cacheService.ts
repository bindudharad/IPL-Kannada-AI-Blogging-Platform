import { redis } from "../config/redis.js";

type CacheValue = string;

const memoryCache = new Map<string, { expiresAt: number; value: CacheValue }>();

export async function getCache<T>(key: string): Promise<T | null> {
  try {
    const cached = await redis.get(key);
    if (cached) {
      return JSON.parse(cached) as T;
    }
  } catch {
    const fallback = memoryCache.get(key);
    if (fallback && fallback.expiresAt > Date.now()) {
      return JSON.parse(fallback.value) as T;
    }
  }

  return null;
}

export async function setCache(key: string, value: unknown, ttlSeconds = 60) {
  const serialized = JSON.stringify(value);

  try {
    await redis.set(key, serialized, "EX", ttlSeconds);
  } catch {
    memoryCache.set(key, {
      value: serialized,
      expiresAt: Date.now() + ttlSeconds * 1000
    });
  }
}

export async function deleteCache(key: string) {
  memoryCache.delete(key);

  try {
    await redis.del(key);
  } catch {
    // Ignore redis failures when memory fallback is active.
  }
}

export async function deleteCacheByPrefix(prefix: string) {
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }

  try {
    let cursor = "0";

    do {
      const [nextCursor, keys] = await redis.scan(cursor, "MATCH", `${prefix}*`, "COUNT", 100);
      cursor = nextCursor;

      if (keys.length) {
        await redis.del(...keys);
      }
    } while (cursor !== "0");
  } catch {
    // Ignore redis failures when memory fallback is active.
  }
}
