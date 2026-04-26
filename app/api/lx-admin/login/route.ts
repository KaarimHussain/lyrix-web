import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongoose";
import Project from "@/models/Project";

const LOGIN_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const LOGIN_RATE_LIMIT_MAX_FAILURES = 5; // 5 failed attempts

type LoginAttempt = {
  count: number;
  resetAt: number;
};

const loginAttempts = new Map<string, LoginAttempt>();

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "unknown"
  );
}

function getRateLimitKey(request: Request, lxProjectId: string) {
  return `${lxProjectId}:${getClientIp(request)}`;
}

function isRateLimited(key: string) {
  const attempt = loginAttempts.get(key);

  if (!attempt) {
    return false;
  }

  if (attempt.resetAt <= Date.now()) {
    loginAttempts.delete(key);
    return false;
  }

  return attempt.count >= LOGIN_RATE_LIMIT_MAX_FAILURES;
}

function recordFailedAttempt(key: string) {
  const now = Date.now();
  const existing = loginAttempts.get(key);

  if (!existing || existing.resetAt <= now) {
    loginAttempts.set(key, {
      count: 1,
      resetAt: now + LOGIN_RATE_LIMIT_WINDOW_MS,
    });
    return;
  }

  existing.count += 1;
}

function clearFailedAttempts(key: string) {
  loginAttempts.delete(key);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lxProjectId =
      typeof body?.lxProjectId === "string"
        ? body.lxProjectId.trim().toLowerCase()
        : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!/^lx-prj-[a-z0-9]{7}$/.test(lxProjectId) || !password) {
      return NextResponse.json(
        { error: "Invalid Lyrix project ID or password." },
        { status: 400 }
      );
    }

    const rateLimitKey = getRateLimitKey(request, lxProjectId);

    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { error: "Too many login attempts. Please try again later." },
        { status: 429 }
      );
    }

    await dbConnect();

    const project = await Project.findOne({ lxProjectId })
      .select("+lxAdminPasswordHash name slug lxProjectId")
      .lean();

    if (!project?.lxAdminPasswordHash) {
      recordFailedAttempt(rateLimitKey);
      return NextResponse.json(
        { error: "Lyrix Admin credentials have not been created for this project." },
        { status: 401 }
      );
    }

    const isValidPassword = await bcrypt.compare(
      password,
      project.lxAdminPasswordHash
    );

    if (!isValidPassword) {
      recordFailedAttempt(rateLimitKey);
      return NextResponse.json(
        { error: "Invalid Lyrix project ID or password." },
        { status: 401 }
      );
    }

    clearFailedAttempts(rateLimitKey);

    return NextResponse.json(
      {
        project: {
          id: String(project._id),
          name: project.name,
          slug: project.slug,
          lxProjectId: project.lxProjectId,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/lx-admin/login failed:", error);
    return NextResponse.json(
      { error: "Lyrix Admin login failed. Please try again." },
      { status: 500 }
    );
  }
}
