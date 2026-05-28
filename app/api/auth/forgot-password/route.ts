import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateOtp, OTP_EXPIRY_MINUTES } from "@/lib/otp";
import { sendPasswordResetEmail } from "@/lib/mail";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      return NextResponse.json(
        { error: "No account found with this email" },
        { status: 404 }
      );
    }

    if (!user.password) {
      return NextResponse.json(
        { error: "This account uses Google sign-in. Please use that instead." },
        { status: 400 }
      );
    }

    await prisma.verificationOtp.deleteMany({ where: { userId: user.id } });

    const otp = generateOtp();
    await prisma.verificationOtp.create({
      data: {
        userId: user.id,
        email: user.email,
        otp,
        expiresAt: new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000),
      },
    });

    await sendPasswordResetEmail(user.email, otp, user.name);

    return NextResponse.json({ message: "Reset code sent successfully." });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "Failed to send reset email. Please try again." },
      { status: 500 }
    );
  }
}
