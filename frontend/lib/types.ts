export interface LiveMatch {
  title: string;
  description: string;
  teams: string[];
  eventType: string;
  score: Array<{ team: string; score: string; overs?: string }>;
  happenedAt: string;
}

export interface Article {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  highlights: string[];
  team?: string;
  type?: "summary" | "live" | "news";
  teams: string[];
  tags: string[];
  category: string;
  status: "draft" | "published" | "review";
  views: number;
  readingTime: number;
  publishedAt?: string;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
}

export interface AdminOverview {
  recentArticles: Article[];
  topTeams: Array<{ _id: string; views: number; articles: number }>;
  autoPublishEnabled: boolean;
}
