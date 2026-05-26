import { Queue, Worker } from "bullmq";
import type { Server as SocketIOServer } from "socket.io";
import { redis } from "../config/redis.js";
import { MatchEvent } from "../models/MatchEvent.js";
import { generateFullArticle, generateLiveUpdate, generateMatchSummary, generateShortSummary } from "../services/aiService.js";
import { createStageOneArticle, upgradeStageTwoArticle } from "../services/articleService.js";
import { detectEvent } from "../services/eventDetectionService.js";

const connection = redis.duplicate();
const QUEUE_NAME = "article-generation";
let articleEventIo: SocketIOServer | null = null;

export const articleQueue = new Queue(QUEUE_NAME, { connection });

export function attachArticleQueueSocket(io: SocketIOServer) {
  articleEventIo = io;
}

export async function startQueueWorkers() {
  const worker = new Worker(
    QUEUE_NAME,
    async (job) => {
      if (job.name === "generate-stage-one") {
        const event = await MatchEvent.findById(job.data.eventId);

        if (!event) {
          throw new Error("Event not found for stage one job.");
        }

        const detected = detectEvent(event.payload);
        // Stage 1 creates a short article fast so users are not blocked on the long generation pass.
        const shortSummary =
          detected.eventType === "wicket"
            ? await generateLiveUpdate(event.payload)
            : await generateShortSummary(event.eventType, event.payload);
        const createdArticle = await createStageOneArticle(event, shortSummary);
        if (createdArticle.status === "published" && articleEventIo) {
          articleEventIo.emit("article-published", createdArticle.toObject());
        }

        await articleQueue.add(
          "generate-stage-two",
          {
            eventId: event.id,
            articleId: createdArticle.id,
            shortSummary: shortSummary.paragraphs.join(" "),
            articleType: job.data.articleType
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

        return { articleId: createdArticle.id, stage: 1 };
      }

      if (job.name === "generate-stage-two") {
        const event = await MatchEvent.findById(job.data.eventId);

        if (!event) {
          throw new Error("Event not found for stage two job.");
        }

        const detected = detectEvent(event.payload);
        const fullArticle =
          detected.eventType === "match_finished"
            ? await generateMatchSummary(event.payload)
            : await generateFullArticle(event.eventType, event.payload, job.data.shortSummary);

        const updatedArticle = await upgradeStageTwoArticle(job.data.articleId, fullArticle);
        if (updatedArticle?.status === "published" && articleEventIo) {
          articleEventIo.emit("article-updated", updatedArticle.toObject());
        }
        event.generationStatus = "completed";
        await event.save();
        return { articleId: job.data.articleId, stage: 2 };
      }

      throw new Error(`Unsupported job name: ${job.name}`);
    },
    {
      connection,
      concurrency: 4
    }
  );

  worker.on("failed", (job, error) => {
    console.error(`Article job failed for ${job?.id ?? "unknown job"}:`, error);
  });
}
