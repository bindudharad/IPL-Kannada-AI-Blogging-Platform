import mongoose, { Schema } from "mongoose";

export interface UserPreferenceDocument extends mongoose.Document {
  deviceToken: string;
  favoriteTeams: string[];
  notificationEnabled: boolean;
  notificationCountByMatch: Map<string, number>;
  createdAt: Date;
  updatedAt: Date;
}

const userPreferenceSchema = new Schema<UserPreferenceDocument>(
  {
    deviceToken: { type: String, required: true, unique: true, index: true },
    favoriteTeams: [{ type: String, required: true }],
    notificationEnabled: { type: Boolean, default: true },
    notificationCountByMatch: { type: Map, of: Number, default: {} }
  },
  { timestamps: true }
);

export const UserPreference = mongoose.model<UserPreferenceDocument>("UserPreference", userPreferenceSchema);
