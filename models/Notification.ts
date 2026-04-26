import { Document, Schema, Types, model, models } from "mongoose";

export type NotificationCategory = "project" | "plugin" | "security" | "system";

export interface INotification extends Document {
  ownerId: Types.ObjectId;
  title: string;
  message: string;
  category: NotificationCategory;
  href?: string | null;
  readAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 280,
    },
    category: {
      type: String,
      enum: ["project", "plugin", "security", "system"],
      default: "system",
      required: true,
    },
    href: {
      type: String,
      default: null,
      trim: true,
    },
    readAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

NotificationSchema.index({ ownerId: 1, createdAt: -1 });
NotificationSchema.index({ ownerId: 1, readAt: 1, createdAt: -1 });

const Notification =
  models.Notification || model<INotification>("Notification", NotificationSchema);

export default Notification;
