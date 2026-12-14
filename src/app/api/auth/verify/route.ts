import { NextResponse } from "next/server";
import { verifyAuthToken } from "@/src/lib/auth-jwt";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const authorization = request.headers.get("authorization") ?? "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!token) {
    return NextResponse.json({ error: "Authentication token is required." }, { status: 401 });
  }

  try {
    const claims = verifyAuthToken(token);
    if (!claims) {
      return NextResponse.json({ error: "Authentication token is invalid." }, { status: 401 });
    }
    return NextResponse.json({
      user: { name: claims.name, ContactNo: claims.ContactNo, email: claims.email },
    });
  } catch (cause) {
    if (cause instanceof Error && cause.message.startsWith("JWT_SECRET")) {
      return NextResponse.json({ error: cause.message }, { status: 500 });
    }
    return NextResponse.json({ error: "Authentication token is invalid or expired." }, { status: 401 });
  }
}
