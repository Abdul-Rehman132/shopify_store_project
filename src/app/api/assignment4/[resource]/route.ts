import { NextResponse } from "next/server";
import { getAssignment4Collection } from "@/src/lib/assignment4-api";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ resource: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { resource } = await params;
  const collection = getAssignment4Collection(resource);
  if (!collection) return NextResponse.json({ error: "Unknown table." }, { status: 404 });

  try {
    return NextResponse.json({ records: await collection.list() });
  } catch (cause) {
    console.error(`Assignment 4 ${resource} could not be loaded.`, cause);
    return NextResponse.json({ error: "Could not load records. Check the database connection." }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: RouteContext) {
  const { resource } = await params;
  const collection = getAssignment4Collection(resource);
  if (!collection) return NextResponse.json({ error: "Unknown table." }, { status: 404 });

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  try {
    const result = await collection.create(input);
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
    return NextResponse.json({ record: result.value }, { status: 201 });
  } catch (cause) {
    if (isDuplicateKeyError(cause)) {
      return NextResponse.json({ error: "That slug or order code is already in use." }, { status: 409 });
    }
    console.error(`Assignment 4 ${resource} record could not be created.`, cause);
    return NextResponse.json({ error: "Could not save the record. Check the database connection." }, { status: 500 });
  }
}

function isDuplicateKeyError(cause: unknown): boolean {
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === 11000;
}
