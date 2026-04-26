import mongoose from "mongoose";
import dbConnect from "@/lib/mongoose";
import Notification, { NotificationCategory } from "@/models/Notification";

type CreateNotificationInput = {
  ownerId: string;
  title: string;
  message: string;
  category?: NotificationCategory;
  href?: string | null;
};

type GetNotificationsOptions = {
  ownerId: string;
  limit?: number;
  unreadOnly?: boolean;
};

function toObjectId(id: string) {
  return new mongoose.Types.ObjectId(id);
}

function serializeNotification(notification: {
  _id: unknown;
  title: string;
  message: string;
  category: NotificationCategory;
  href?: string | null;
  readAt?: Date | string | null;
  createdAt: Date | string;
}) {
  return {
    id: String(notification._id),
    title: notification.title,
    message: notification.message,
    category: notification.category,
    href: notification.href ?? null,
    unread: !notification.readAt,
    createdAt:
      notification.createdAt instanceof Date
        ? notification.createdAt.toISOString()
        : String(notification.createdAt),
    readAt: notification.readAt
      ? notification.readAt instanceof Date
        ? notification.readAt.toISOString()
        : String(notification.readAt)
      : null,
  };
}

export class NotificationService {
  static async create({
    ownerId,
    title,
    message,
    category = "system",
    href = null,
  }: CreateNotificationInput) {
    await dbConnect();

    const notification = await Notification.create({
      ownerId,
      title,
      message,
      category,
      href,
      readAt: null,
    });

    return serializeNotification(notification);
  }

  static async getByOwner({
    ownerId,
    limit = 10,
    unreadOnly = false,
  }: GetNotificationsOptions) {
    await dbConnect();

    const safeLimit = Math.min(50, Math.max(1, limit));
    const query: Record<string, unknown> = { ownerId: toObjectId(ownerId) };
    if (unreadOnly) {
      query.readAt = null;
    }

    const [notifications, unreadCount] = await Promise.all([
      Notification.find(query).sort({ createdAt: -1 }).limit(safeLimit).lean(),
      Notification.countDocuments({ ownerId: ownerId, readAt: null }),
    ]);

    return {
      notifications: notifications.map(serializeNotification),
      unreadCount,
    };
  }

  static async markAllRead(ownerId: string) {
    await dbConnect();

    await Notification.updateMany(
      { ownerId, readAt: null },
      { $set: { readAt: new Date() } }
    );

    return { ok: true };
  }
}
