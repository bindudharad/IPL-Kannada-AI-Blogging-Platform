export type EventType =
  | "match_finished"
  | "wicket"
  | "big_score"
  | "team_announcement"
  | "match_start"
  | "general_news";

export type ArticleStatus = "draft" | "published" | "review";
export type ArticleType = "summary" | "live" | "news";

export interface MatchScore {
  team: string;
  score: string;
  overs?: string;
}

export interface IngestedEventPayload {
  eventType?: string;
  matchId: string;
  title: string;
  description: string;
  teams: string[];
  tournament?: string;
  score?: MatchScore[];
  stats?: Record<string, string | number>;
  metadata?: Record<string, unknown>;
  happenedAt?: string;
}

export interface DetectedEventResult {
  eventType: EventType;
  articleType: ArticleType;
  shouldGenerate: boolean;
}
