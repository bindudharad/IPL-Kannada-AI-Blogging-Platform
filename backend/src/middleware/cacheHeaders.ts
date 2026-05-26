import type { Request, Response, NextFunction } from "express";

export function cacheHeaders(seconds: number) {
  return (_req: Request, res: Response, next: NextFunction) => {
    const staleSeconds = seconds * 5;
    res.setHeader("Cache-Control", `public, max-age=${Math.max(5, Math.floor(seconds / 2))}, s-maxage=${seconds}, stale-while-revalidate=${staleSeconds}`);
    res.setHeader("CDN-Cache-Control", `public, s-maxage=${seconds}, stale-while-revalidate=${staleSeconds}`);
    res.setHeader("Surrogate-Control", `max-age=${seconds}, stale-while-revalidate=${staleSeconds}`);
    res.setHeader("Vary", "Accept-Encoding");
    next();
  };
}
