import { Router } from "express";
import { Article } from "../models/Article.js";
import { MatchEvent } from "../models/MatchEvent.js";
import { cacheHeaders } from "../middleware/cacheHeaders.js";
import { getCache, setCache } from "../services/cacheService.js";

export const publicRouter = Router();

async function getTeamArticles(teamName: string) {
  return Article.find({ team: teamName.toUpperCase(), status: "published" })
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(24)
    .lean();
}

publicRouter.get("/health", (_req, res) => {
  res.json({ ok: true });
});

publicRouter.get("/live-match", cacheHeaders(10), async (_req, res) => {
  const cacheKey = "live-match";
  const cached = await getCache(cacheKey);

  if (cached) {
    return res.json(cached);
  }

  const latestEvent = await MatchEvent.findOne({
    eventType: { $in: ["match_start", "wicket", "big_score", "match_finished"] }
  }).sort({ happenedAt: -1 });

  const response = latestEvent
    ? {
        title: latestEvent.title,
        description: latestEvent.description,
        teams: latestEvent.teams,
        eventType: latestEvent.eventType,
        score: latestEvent.payload.score ?? [],
        happenedAt: latestEvent.happenedAt
      }
    : null;

  await setCache(cacheKey, response, 10);
  return res.json(response);
});

publicRouter.get("/articles", cacheHeaders(45), async (req, res) => {
  const team = typeof req.query.team === "string" ? req.query.team : undefined;
  const limit = Number(req.query.limit ?? 12);
  const cacheKey = `articles:${team ?? "all"}:${limit}`;
  const cached = await getCache(cacheKey);

  if (cached) {
    return res.json(cached);
  }

  const query = {
    status: "published",
    ...(team ? { team: team.toUpperCase() } : {})
  };

  const articles = await Article.find(query)
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(limit)
    .lean();

  await setCache(cacheKey, articles, 45);
  return res.json(articles);
});

publicRouter.get("/articles/:id", cacheHeaders(120), async (req, res) => {
  const idOrSlug = String(req.params.id);
  const cacheKey = `article:${idOrSlug}`;
  const cached = await getCache(cacheKey);

  if (cached) {
    return res.json(cached);
  }

  const lookup = /^[a-f\d]{24}$/i.test(idOrSlug) ? { _id: idOrSlug } : { slug: idOrSlug };
  const article = await Article.findOneAndUpdate(
    lookup,
    { $inc: { views: 1 } },
    { new: true }
  );

  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }

  await setCache(cacheKey, article, 120);
  return res.json(article);
});

publicRouter.get("/teams/:teamName", cacheHeaders(90), async (req, res) => {
  const teamName = String(req.params.teamName).toUpperCase();
  const cacheKey = `team:${teamName}`;
  const cached = await getCache(cacheKey);

  if (cached) {
    return res.json(cached);
  }

  const articles = await getTeamArticles(teamName);

  await setCache(cacheKey, articles, 90);
  return res.json(articles);
});

// Backward-compatible alias used by the existing frontend.
publicRouter.get("/teams/:team/articles", cacheHeaders(60), async (req, res) => {
  const teamName = String(req.params.team).toUpperCase();
  return res.json(await getTeamArticles(teamName));
});
