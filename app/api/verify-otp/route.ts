import { verifyJWT, signJWT } from "@/lib/jwt";
import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {phone, otp} = body;


    const otpToken = request.cookies.get('otp_token')?.value;
    if (!otpToken) {
      return NextResponse.json({message: "OTP token is missing"}, {status: 400});
    }

    const otpData = await verifyJWT(otpToken);

    if(Date.now() > otpData.expires) {
      return NextResponse.json({message: "OTP has expired"}, {status: 400});
    }

    //verify OTP
    if(otpData.otp !== otp || otpData.user.phone !== phone) {
      return NextResponse.json({message: "Invalid OTP or phone number"}, {status: 400});
    }

    //create token
    const authToken = await signJWT({user: otpData.user, expires: Date.now() + 7 * 24 * 60 * 60 * 1000}); //7 days

    const response = NextResponse.json({message: "OTP verified successfully"});

    //set auth token
    response.cookies.set('token', authToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      sameSite: 'strict',
    });

    //clear otp token
    response.cookies.delete('otp_token');

    return response;
  }
  catch (error) {
    console.log(error);
    return NextResponse.json(
      {message: error instanceof Error ? error.message : "Internal Server Error"},
      {status: 500}
    );
  }
}
