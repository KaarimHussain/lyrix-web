import prisma from "@/lib/prisma";

export type RecentActivityRecord = {
  id: string;
  action: string;
  target: string;
  project: string;
  createdAt: string;
};

export class RecentActivityService {
  static async createActivity(input: {
    ownerId: string;
    action: string;
    target: string;
    project: string;
  }) {
    return prisma.recentActivity.create({ data: input });
  }

  static async logProjectCreated(input: {
    ownerId: string;
    projectName: string;
  }) {
    return RecentActivityService.createActivity({
      ownerId: input.ownerId,
      action: "Created project",
      target: input.projectName,
      project: input.projectName,
    });
  }

  static async getRecentByOwner(
    ownerId: string,
    limit = 5
  ): Promise<RecentActivityRecord[]> {
    const safeLimit = Math.min(20, Math.max(1, limit));

    const docs = await prisma.recentActivity.findMany({
      where: { ownerId },
      orderBy: { createdAt: "desc" },
      take: safeLimit,
    });

    return docs.map((doc) => ({
      id: doc.id,
      action: doc.action,
      target: doc.target,
      project: doc.project,
      createdAt: doc.createdAt.toISOString(),
    }));
  }
}
