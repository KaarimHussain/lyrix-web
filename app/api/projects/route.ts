import { NextResponse } from "next/server";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { RecentActivityService } from "@/lib/services/recent-activity.service";
import { NotificationService } from "@/lib/services/notification.service";
import { randomBytes } from "crypto";
import type { ProjectType, ProjectEnvironment } from "@prisma/client";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function generateLxProjectId() {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const suffix = randomBytes(4).toString("hex").slice(0, 7);
    const lxProjectId = `lx-prj-${suffix}`;
    const existing = await prisma.project.findUnique({
      where: { lxProjectId },
      select: { id: true },
    });
    if (!existing) return lxProjectId;
  }
  throw new Error("Unable to generate a unique Lyrix project ID.");
}

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
    const limitRaw = Number.parseInt(searchParams.get("limit") || "8", 10) || 8;
    const limit = Math.min(50, Math.max(1, limitRaw));
    const skip = (page - 1) * limit;

    const where = {
      ownerId: session.user.id,
      ...(status === "live" || status === "draft"
        ? { status: status as "live" | "draft" }
        : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" as const } },
              { slug: { contains: q, mode: "insensitive" as const } },
              { url: { contains: q, mode: "insensitive" as const } },
            ],
          }
        : {}),
    };

    const [projects, totalFiltered, totalProjectsCount, statsAggregate, liveProjectsCount] =
      await Promise.all([
        prisma.project.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          skip,
          take: limit,
          omit: { lxAdminPasswordHash: true },
        }),
        prisma.project.count({ where }),
        prisma.project.count({ where: { ownerId: session.user.id } }),
        prisma.project.aggregate({
          where: { ownerId: session.user.id },
          _sum: { blocksCount: true, pagesCount: true },
        }),
        prisma.project.count({
          where: { ownerId: session.user.id, status: "live" },
        }),
      ]);

    return NextResponse.json(
      {
        projects,
        pagination: {
          page,
          limit,
          total: totalFiltered,
          totalPages: Math.max(1, Math.ceil(totalFiltered / limit)),
        },
        stats: {
          totalProjects: totalProjectsCount,
          liveProjects: liveProjectsCount,
          totalBlocks: statsAggregate._sum.blocksCount ?? 0,
          totalPages: statsAggregate._sum.pagesCount ?? 0,
        },
        filters: {
          q,
          status: status === "live" || status === "draft" ? status : "",
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/projects failed:", error);
    return NextResponse.json(
      { error: "We couldn't load your projects right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const incomingSlug = typeof body?.slug === "string" ? body.slug.trim() : "";
    const slug = slugify(incomingSlug || name);
    const type = typeof body?.type === "string" ? body.type : "website";
    const environment =
      typeof body?.environment === "string" ? body.environment : "development";
    const enableVersioning = body?.enableVersioning !== false;
    const enableTeamCollab = body?.enableTeamCollab === true;

    if (!name) {
      return NextResponse.json(
        { error: "Project name is required." },
        { status: 400 }
      );
    }

    if (!slug) {
      return NextResponse.json(
        { error: "Project slug is required." },
        { status: 400 }
      );
    }

    if (!["website", "landing", "docs", "app"].includes(type)) {
      return NextResponse.json(
        { error: "Invalid project type." },
        { status: 400 }
      );
    }

    if (!["development", "staging", "production"].includes(environment)) {
      return NextResponse.json(
        { error: "Invalid project environment." },
        { status: 400 }
      );
    }

    const existing = await prisma.project.findUnique({
      where: { ownerId_slug: { ownerId: session.user.id, slug } },
      select: { id: true },
    });
    if (existing) {
      return NextResponse.json(
        { error: "A project with this slug already exists. Choose a different slug." },
        { status: 409 }
      );
    }

    const project = await prisma.project.create({
      data: {
        ownerId: session.user.id,
        lxProjectId: await generateLxProjectId(),
        name,
        slug,
        type: type as ProjectType,
        environment: environment as ProjectEnvironment,
        status: "draft",
        url: null,
        enableVersioning,
        enableTeamCollab,
        blocksCount: 0,
        pagesCount: 0,
      },
      omit: { lxAdminPasswordHash: true },
    });

    try {
      await RecentActivityService.logProjectCreated({
        ownerId: session.user.id,
        projectName: project.name,
      });
    } catch (activityError) {
      console.warn("Failed to write recent activity for project creation:", activityError);
    }

    try {
      await NotificationService.create({
        ownerId: session.user.id,
        title: "Project created",
        message: `${project.name} is ready for setup.`,
        category: "project",
        href: `/dashboard/projects/${project.id}`,
      });
    } catch (notificationError) {
      console.warn("Failed to write notification for project creation:", notificationError);
    }

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects failed:", error);
    return NextResponse.json(
      { error: "Project creation failed. Please try again." },
      { status: 500 }
    );
  }
}
