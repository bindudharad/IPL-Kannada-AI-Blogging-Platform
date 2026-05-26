import mongoose, { Schema } from "mongoose";
import type { EventType, IngestedEventPayload } from "../types/domain.js";

export interface MatchEventDocument extends mongoose.Document {
  matchId: string;
  eventType: EventType;
  title: string;
  description: string;
  teams: string[];
  payload: IngestedEventPayload;
  safeForAutoPublish: boolean;
  generationStatus: "pending" | "queued" | "completed" | "skipped" | "failed";
  happenedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const matchEventSchema = new Schema<MatchEventDocument>(
  {
    matchId: { type: String, required: true, index: true },
    eventType: {
      type: String,
      enum: ["match_finished", "wicket", "big_score", "team_announcement", "match_start", "general_news"],
      required: true,
      index: true
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    teams: [{ type: String, required: true }],
    payload: { type: Schema.Types.Mixed, required: true },
    safeForAutoPublish: { type: Boolean, default: true },
    generationStatus: {
      type: String,
      enum: ["pending", "queued", "completed", "skipped", "failed"],
      default: "pending",
      index: true
    },
    happenedAt: { type: Date, required: true }
  },
  { timestamps: true }
);

export const MatchEvent = mongoose.model<MatchEventDocument>("MatchEvent", matchEventSchema);
