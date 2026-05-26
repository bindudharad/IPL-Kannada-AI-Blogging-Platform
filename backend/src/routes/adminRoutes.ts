import { Router } from "express";
import { env } from "../config/env.js";
import { requireApiKey } from "../middleware/requireApiKey.js";
import { Article } from "../models/Article.js";
import { AdminSetting } from "../models/AdminSetting.js";
import { invalidateArticleCaches } from "../services/articleService.js";
import { getReadingTime } from "../utils/readingTime.js";
import { buildArticleSlug } from "../utils/slug.js";

export const adminRouter = Router();
adminRouter.use(requireApiKey(env.ADMIN_API_KEY));

adminRouter.get("/overview", async (_req, res) => {
  const [recentArticles, topTeams, settings] = await Promise.all([
    Article.find().sort({ createdAt: -1 }).limit(15).lean(),
    Article.aggregate([
      { $match: { status: "published" } },
      { $unwind: "$teams" },
      { $group: { _id: "$teams", views: { $sum: "$views" }, articles: { $sum: 1 } } },
      { $sort: { views: -1 } },
      { $limit: 5 }
    ]),
    AdminSetting.findOne()
  ]);

  return res.json({
    recentArticles,
    topTeams,
    autoPublishEnabled: settings?.autoPublishEnabled ?? true
  });
});

adminRouter.patch("/articles/:id", async (req, res) => {
  const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });

  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }

  await invalidateArticleCaches(article.slug);

  return res.json(article);
});

adminRouter.patch("/settings/auto-publish", async (req, res) => {
  const { autoPublishEnabled } = req.body as { autoPublishEnabled: boolean };
  const settings = await AdminSetting.findOneAndUpdate(
    {},
    { autoPublishEnabled },
    { upsert: true, new: true }
  );

  return res.json(settings);
});

adminRouter.post("/publish", async (req, res) => {
  const { title, content, team, type } = req.body as {
    title: string;
    content: string[] | string;
    team: string;
    type: "summary" | "live" | "news";
  };

  const paragraphs = Array.isArray(content) ? content : [content];
  const article = await Article.create({
    slug: `${buildArticleSlug(title)}-${Date.now().toString().slice(-6)}`,
    title,
    excerpt: paragraphs[0]?.slice(0, 180) ?? "",
    content: paragraphs,
    team: team.toUpperCase(),
    type,
    highlights: paragraphs.slice(0, 3),
    teams: [team.toUpperCase()],
    tags: [team.toUpperCase(), type],
    category: type,
    status: "published",
    autoPublished: false,
    readingTime: getReadingTime(paragraphs),
    seoTitle: title,
    seoDescription: paragraphs[0]?.slice(0, 160) ?? title,
    publishedAt: new Date()
  });

  await invalidateArticleCaches(article.slug);

  return res.status(201).json(article);
});

adminRouter.post("/toggle-auto", async (req, res) => {
  const { enabled } = req.body as { enabled: boolean };
  const settings = await AdminSetting.findOneAndUpdate(
    {},
    { autoPublishEnabled: enabled },
    { upsert: true, new: true }
  );

  return res.json({
    autoPublishEnabled: settings?.autoPublishEnabled ?? enabled
  });
});
