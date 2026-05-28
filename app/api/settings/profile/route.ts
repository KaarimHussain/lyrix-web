import { NextResponse } from "next/server";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { name: true, email: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(
      { profile: { name: user.name, email: user.email } },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/settings/profile failed:", error);
    return NextResponse.json(
      { error: "Unable to load profile settings." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";

    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: { name },
      select: { name: true, email: true },
    });

    return NextResponse.json(
      { profile: { name: user.name, email: user.email } },
      { status: 200 }
    );
  } catch (error) {
    console.error("PATCH /api/settings/profile failed:", error);
    return NextResponse.json(
      { error: "Unable to update profile settings." },
      { status: 500 }
    );
  }
}
