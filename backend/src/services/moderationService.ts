import type { EventType } from "../types/domain.js";

const SAFE_TYPES: EventType[] = ["match_finished", "wicket", "big_score", "match_start"];

export function isSafeForAutoPublish(eventType: EventType, title: string, description: string) {
  const sensitivePattern = /(injury|controversy|ban|abuse|politics|death|lawsuit)/i;

  if (!SAFE_TYPES.includes(eventType)) {
    return false;
  }

  return !sensitivePattern.test(`${title} ${description}`);
}

