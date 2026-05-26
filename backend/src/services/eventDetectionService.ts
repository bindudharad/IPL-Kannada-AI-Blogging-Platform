import type { DetectedEventResult, EventType, IngestedEventPayload } from "../types/domain.js";

export function detectEventType(payload: IngestedEventPayload): EventType {
  const raw = payload.eventType?.toLowerCase() ?? "";
  const text = `${payload.title} ${payload.description}`.toLowerCase();

  if (raw.includes("finish") || text.includes("won by") || text.includes("match finished")) {
    return "match_finished";
  }

  if (raw.includes("wicket") || text.includes("wicket")) {
    return "wicket";
  }

  if (raw.includes("big_score") || text.includes("50") || text.includes("100") || text.includes("200")) {
    return "big_score";
  }

  if (raw.includes("announcement") || text.includes("playing xi") || text.includes("squad")) {
    return "team_announcement";
  }

  if (raw.includes("start") || text.includes("toss") || text.includes("match start")) {
    return "match_start";
  }

  return "general_news";
}

export function detectEvent(matchData: IngestedEventPayload): DetectedEventResult {
  const eventType = detectEventType(matchData);

  if (eventType === "match_finished") {
    return {
      eventType,
      articleType: "summary",
      shouldGenerate: true
    };
  }

  if (eventType === "wicket") {
    return {
      eventType,
      articleType: "live",
      shouldGenerate: true
    };
  }

  return {
    eventType,
    articleType: "news",
    shouldGenerate: eventType === "big_score" || eventType === "team_announcement" || eventType === "match_start"
  };
}
