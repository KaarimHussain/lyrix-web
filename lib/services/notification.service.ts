import prisma from "@/lib/prisma";
import type { NotificationCategory } from "@prisma/client";

export type { NotificationCategory };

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

function serializeNotification(notification: {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  href: string | null;
  readAt: Date | null;
  createdAt: Date;
}) {
  return {
    id: notification.id,
    title: notification.title,
    message: notification.message,
    category: notification.category,
    href: notification.href,
    unread: !notification.readAt,
    createdAt: notification.createdAt.toISOString(),
    readAt: notification.readAt ? notification.readAt.toISOString() : null,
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
    const notification = await prisma.notification.create({
      data: { ownerId, title, message, category, href, readAt: null },
    });
    return serializeNotification(notification);
  }

  static async getByOwner({
    ownerId,
    limit = 10,
    unreadOnly = false,
  }: GetNotificationsOptions) {
    const safeLimit = Math.min(50, Math.max(1, limit));
    const where = {
      ownerId,
      ...(unreadOnly ? { readAt: null } : {}),
    };

    const [notifications, unreadCount] = await Promise.all([
      prisma.notification.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: safeLimit,
      }),
      prisma.notification.count({ where: { ownerId, readAt: null } }),
    ]);

    return {
      notifications: notifications.map(serializeNotification),
      unreadCount,
    };
  }

  static async markAllRead(ownerId: string) {
    await prisma.notification.updateMany({
      where: { ownerId, readAt: null },
      data: { readAt: new Date() },
    });
    return { ok: true };
  }
}
