import type { NextFunction, Request, Response } from "express";

export function requireApiKey(expectedKey?: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!expectedKey) {
      return next();
    }

    const bearer = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.slice("Bearer ".length)
      : undefined;
    const headerKey = req.headers["x-api-key"];
    const apiKey = typeof headerKey === "string" ? headerKey : bearer;

    if (apiKey !== expectedKey) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    next();
  };
}

