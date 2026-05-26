import mongoose, { Schema } from "mongoose";

export interface UserDocument extends mongoose.Document {
  favoriteTeam: string;
  notificationEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    favoriteTeam: { type: String, required: true, uppercase: true, index: true },
    notificationEnabled: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const User = mongoose.model<UserDocument>("User", userSchema);
