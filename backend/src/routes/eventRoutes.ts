import { Router } from "express";
import { env } from "../config/env.js";
import { requireApiKey } from "../middleware/requireApiKey.js";
import { MatchEvent } from "../models/MatchEvent.js";
import { detectEvent } from "../services/eventDetectionService.js";
import { isSafeForAutoPublish } from "../services/moderationService.js";
import { notifyUsersForEvent } from "../services/notificationService.js";
import { triggerArticleGenerationFromEvent } from "../services/eventTriggerService.js";
import type { Server as SocketIOServer } from "socket.io";
import type { IngestedEventPayload } from "../types/domain.js";

export function buildEventRouter(io: SocketIOServer) {
  const router = Router();
  router.use(requireApiKey(env.INGEST_API_KEY));

  router.post("/ingest", async (req, res) => {
    const payload = req.body as IngestedEventPayload;
    const detected = detectEvent(payload);
    const eventType = detected.eventType;
    const safeForAutoPublish = isSafeForAutoPublish(eventType, payload.title, payload.description);

    const event = await MatchEvent.create({
      matchId: payload.matchId,
      eventType,
      title: payload.title,
      description: payload.description,
      teams: payload.teams.map((team) => team.toUpperCase()),
      payload,
      safeForAutoPublish,
      generationStatus: "pending",
      happenedAt: payload.happenedAt ? new Date(payload.happenedAt) : new Date()
    });

    io.emit("match-event", {
      id: event.id,
      title: event.title,
      description: event.description,
      eventType: event.eventType,
      teams: event.teams,
      score: event.payload.score ?? [],
      happenedAt: event.happenedAt
    });

    const notificationResult = await notifyUsersForEvent(event);
    const generationTrigger = await triggerArticleGenerationFromEvent(event);

    return res.status(202).json({
      message: "Event accepted",
      eventId: event.id,
      eventType,
      safeForAutoPublish,
      notifications: notificationResult,
      generation: generationTrigger
    });
  });

  return router;
}
