import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { NotificationService } from "@/lib/services/notification.service";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limitRaw = Number.parseInt(searchParams.get("limit") || "10", 10);
    const limit = Number.isFinite(limitRaw) ? limitRaw : 10;
    const unreadOnly = searchParams.get("unread") === "true";

    const result = await NotificationService.getByOwner({
      ownerId: session.user.id,
      limit,
      unreadOnly,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/notifications failed:", error);
    return NextResponse.json(
      { error: "Unable to load notifications right now." },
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

    const body = await request.json().catch(() => ({}));

    if (body?.action !== "mark-all-read") {
      return NextResponse.json(
        { error: "Unsupported notification action." },
        { status: 400 }
      );
    }

    const result = await NotificationService.markAllRead(session.user.id);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/notifications failed:", error);
    return NextResponse.json(
      { error: "Unable to update notifications right now." },
      { status: 500 }
    );
  }
}
