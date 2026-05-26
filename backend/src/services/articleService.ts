import { Article } from "../models/Article.js";
import { AdminSetting } from "../models/AdminSetting.js";
import type { MatchEventDocument } from "../models/MatchEvent.js";
import { buildArticleSlug } from "../utils/slug.js";
import { getReadingTime } from "../utils/readingTime.js";
import { deleteCache, deleteCacheByPrefix } from "./cacheService.js";

interface GeneratedArticleShape {
  title: string;
  excerpt: string;
  highlights: string[];
  paragraphs: string[];
  seoTitle?: string;
  seoDescription?: string;
  tags?: string[];
}

function mapEventTypeToArticleType(eventType: MatchEventDocument["eventType"]) {
  if (eventType === "match_finished") {
    return "summary";
  }

  if (eventType === "wicket") {
    return "live";
  }

  return "news";
}

export async function ensureAdminSettings() {
  const existing = await AdminSetting.findOne();
  if (existing) {
    return existing;
  }

  return AdminSetting.create({ autoPublishEnabled: true });
}

export async function createStageOneArticle(event: MatchEventDocument, article: GeneratedArticleShape) {
  const settings = await ensureAdminSettings();
  const shouldAutoPublish = settings.autoPublishEnabled && event.safeForAutoPublish;
  const slug = `${buildArticleSlug(article.title)}-${Date.now().toString().slice(-6)}`;

  const createdArticle = await Article.create({
    slug,
    title: article.title,
    excerpt: article.excerpt,
    content: article.paragraphs,
    team: event.teams[0],
    type: mapEventTypeToArticleType(event.eventType),
    highlights: article.highlights,
    teams: event.teams,
    tags: article.tags ?? event.teams,
    category: event.eventType,
    status: shouldAutoPublish ? "published" : "review",
    autoPublished: shouldAutoPublish,
    sourceEventId: event._id,
    readingTime: getReadingTime(article.paragraphs),
    seoTitle: article.seoTitle ?? article.title,
    seoDescription: article.seoDescription ?? article.excerpt,
    publishedAt: shouldAutoPublish ? new Date() : undefined
  });

  await invalidateArticleCaches(createdArticle.slug);
  return createdArticle;
}

export async function upgradeStageTwoArticle(articleId: string, article: GeneratedArticleShape) {
  const updatedArticle = await Article.findByIdAndUpdate(
    articleId,
    {
      title: article.title,
      excerpt: article.excerpt,
      content: article.paragraphs,
      highlights: article.highlights,
      tags: article.tags ?? [],
      seoTitle: article.seoTitle ?? article.title,
      seoDescription: article.seoDescription ?? article.excerpt,
      readingTime: getReadingTime(article.paragraphs)
    },
    { new: true }
  );

  if (updatedArticle) {
    await invalidateArticleCaches(updatedArticle.slug);
  }

  return updatedArticle;
}

export async function invalidateArticleCaches(slug: string) {
  await Promise.all([
    deleteCache("live-match"),
    deleteCache(`article:${slug}`),
    deleteCacheByPrefix("articles:"),
    deleteCacheByPrefix("team:")
  ]);
}
