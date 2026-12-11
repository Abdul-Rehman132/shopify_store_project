import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import User from "@/src/models/User";
import { connectToDatabase } from "@/src/lib/mongodb";
import {
  validateContactNo,
  validateEmail,
  validateName,
  validatePassword,
} from "@/src/lib/auth-validation";

export const runtime = "nodejs";

type RegistrationInput = {
  name: string;
  ContactNo: string;
  email: string;
  password: string;
};

function isRegistrationInput(value: unknown): value is RegistrationInput {
  if (!value || typeof value !== "object") return false;
  const input = value as Record<string, unknown>;
  return (
    typeof input.name === "string" &&
    typeof input.ContactNo === "string" &&
    typeof input.email === "string" &&
    typeof input.password === "string"
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isRegistrationInput(body)) {
    return NextResponse.json({ error: "All registration fields are required." }, { status: 400 });
  }

  const validationError =
    validateName(body.name) ??
    validateContactNo(body.ContactNo) ??
    validateEmail(body.email) ??
    validatePassword(body.password);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const email = body.email.trim().toLowerCase();
    const existingUser = await User.findOne({ email }).lean();
    if (existingUser) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const password = await bcrypt.hash(body.password, 12);
    await User.create({
      name: body.name.trim(),
      ContactNo: body.ContactNo.trim(),
      email,
      password,
    });

    return NextResponse.json({ message: "Registration successful. Please log in." }, { status: 201 });
  } catch (cause) {
    if (
      typeof cause === "object" &&
      cause !== null &&
      "code" in cause &&
      cause.code === 11000
    ) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }
    console.error("Registration could not be completed. Check MongoDB connectivity and server configuration.");
    return NextResponse.json({ error: "Registration could not be completed. Check server configuration." }, { status: 500 });
  }
}
