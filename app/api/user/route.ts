import { NextRequest, NextResponse } from "next/server";
import { verifyJWT } from "@/lib/jwt";

export async function GET(request: NextRequest) {
  try {
    
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: "Authentication token is missing" }, { status: 401 });
    }

    const payload = await verifyJWT(token);
    return NextResponse.json(payload.user);

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}