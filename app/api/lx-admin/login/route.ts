import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongoose";
import Project from "@/models/Project";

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

    await dbConnect();

    const project = await Project.findOne({ lxProjectId })
      .select("+lxAdminPasswordHash name slug lxProjectId")
      .lean();

    if (!project?.lxAdminPasswordHash) {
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
      return NextResponse.json(
        { error: "Invalid Lyrix project ID or password." },
        { status: 401 }
      );
    }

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
