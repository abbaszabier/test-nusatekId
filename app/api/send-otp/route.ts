import { NextRequest, NextResponse } from "next/server";
import { generateOTP, sendOTP } from "@/lib/twilio";
import { loginSchema } from "@/lib/validation";
import { signJWT } from "@/lib/jwt";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = loginSchema.parse(body);

    // Generate OTP
    const otp = generateOTP();

    // Store OTP in temporary storage (in production, use Redis)
    const otpData = {
      otp,
      user: validatedData,
      expires: Date.now() + 10 * 60 * 1000, // 10 minutes
    };

    // Send OTP via Twilio
    await sendOTP(validatedData.phone, otp);

    // Create temporary token with OTP data
    const token = await signJWT(otpData);

    const response = NextResponse.json({ message: "OTP sent successfully" });
    response.cookies.set("otp_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 10 * 60, // 10 minutes
    });

    return response;
  } catch (error) {
    console.error("Send OTP error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 400 });
  }
}
