import mongoose, { Schema } from "mongoose";
import type { ArticleStatus, ArticleType } from "../types/domain.js";

export interface ArticleDocument extends mongoose.Document {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  team: string;
  type: ArticleType;
  highlights: string[];
  teams: string[];
  tags: string[];
  category: string;
  status: ArticleStatus;
  autoPublished: boolean;
  sourceEventId?: mongoose.Types.ObjectId;
  readingTime: number;
  views: number;
  seoTitle: string;
  seoDescription: string;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const articleSchema = new Schema<ArticleDocument>(
  {
    slug: { type: String, unique: true, required: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: [{ type: String, required: true }],
    // `team` and `type` are the simplified fields requested by the API contract.
    team: { type: String, required: true, index: true },
    type: { type: String, enum: ["summary", "live", "news"], required: true, index: true },
    highlights: [{ type: String, required: true }],
    teams: [{ type: String, required: true, index: true }],
    tags: [{ type: String, default: [] }],
    category: { type: String, required: true },
    status: { type: String, enum: ["draft", "published", "review"], default: "draft", index: true },
    autoPublished: { type: Boolean, default: false },
    sourceEventId: { type: Schema.Types.ObjectId, ref: "MatchEvent" },
    readingTime: { type: Number, default: 2 },
    views: { type: Number, default: 0 },
    seoTitle: { type: String, required: true },
    seoDescription: { type: String, required: true },
    publishedAt: { type: Date }
  },
  { timestamps: true }
);

export const Article = mongoose.model<ArticleDocument>("Article", articleSchema);

