import { articleQueue } from "../jobs/queues.js";
import { MatchEvent, type MatchEventDocument } from "../models/MatchEvent.js";
import { detectEvent } from "./eventDetectionService.js";

function buildEventFingerprint(event: MatchEventDocument) {
  return `${event.matchId}:${event.eventType}:${event.title.trim().toLowerCase()}`;
}

export async function isDuplicateRecentEvent(event: MatchEventDocument) {
  const fingerprint = buildEventFingerprint(event);
  const recentWindow = new Date(Date.now() - 5 * 60 * 1000);

  const duplicates = await MatchEvent.findOne({
    _id: { $ne: event._id },
    matchId: event.matchId,
    eventType: event.eventType,
    title: event.title,
    createdAt: { $gte: recentWindow }
  }).lean();

  return {
    isDuplicate: Boolean(duplicates),
    fingerprint
  };
}

export async function triggerArticleGenerationFromEvent(event: MatchEventDocument) {
  const detected = detectEvent(event.payload);

  if (!event.safeForAutoPublish || !detected.shouldGenerate) {
    event.generationStatus = "skipped";
    await event.save();
    return {
      queued: false,
      reason: "event_not_eligible"
    };
  }

  const duplicateCheck = await isDuplicateRecentEvent(event);

  if (duplicateCheck.isDuplicate) {
    event.generationStatus = "skipped";
    await event.save();
    return {
      queued: false,
      reason: "duplicate_recent_event"
    };
  }

  await articleQueue.add(
    "generate-stage-one",
    {
      eventId: event.id,
      eventType: detected.eventType,
      articleType: detected.articleType,
      fingerprint: duplicateCheck.fingerprint
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000
      }
    }
  );

  event.generationStatus = "queued";
  await event.save();

  return {
    queued: true,
    reason: null,
    articleType: detected.articleType
  };
}
