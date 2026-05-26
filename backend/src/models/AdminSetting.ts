import mongoose, { Schema } from "mongoose";

export interface AdminSettingDocument extends mongoose.Document {
  autoPublishEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const adminSettingSchema = new Schema<AdminSettingDocument>(
  {
    autoPublishEnabled: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const AdminSetting = mongoose.model<AdminSettingDocument>("AdminSetting", adminSettingSchema);

