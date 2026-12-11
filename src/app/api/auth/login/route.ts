import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import User from "@/src/models/User";
import { connectToDatabase } from "@/src/lib/mongodb";
import { createAuthToken, AUTH_COOKIE_NAME, AUTH_TOKEN_TTL_SECONDS } from "@/src/lib/auth-jwt";
import { validateEmail } from "@/src/lib/auth-validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  if (typeof input.email !== "string" || typeof input.password !== "string") {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const emailError = validateEmail(input.email);
  if (emailError) {
    return NextResponse.json({ error: emailError }, { status: 400 });
  }
  if (!input.password || input.password.length > 128) {
    return NextResponse.json({ error: "Enter a password of 1–128 characters." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const user = await User.findOne({ email: input.email.trim().toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(input.password, user.password))) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    const token = createAuthToken({
      id: user.id,
      name: user.name,
      ContactNo: user.ContactNo,
      email: user.email,
    });
    const response = NextResponse.json({
      token,
      user: { name: user.name, ContactNo: user.ContactNo, email: user.email },
    });
    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: AUTH_TOKEN_TTL_SECONDS,
    });
    return response;
  } catch (cause) {
    if (cause instanceof Error && cause.message.startsWith("JWT_SECRET")) {
      return NextResponse.json({ error: cause.message }, { status: 500 });
    }
    console.error("Login could not be completed. Check MongoDB connectivity and server configuration.");
    return NextResponse.json({ error: "Login could not be completed. Check server configuration." }, { status: 500 });
  }
}
