import { NextResponse } from "next/server";
import { getAssignment4Collection } from "@/src/lib/assignment4-api";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ resource: string; id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const { resource, id } = await params;
  const collection = getAssignment4Collection(resource);
  if (!collection) return NextResponse.json({ error: "Unknown table." }, { status: 404 });

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  try {
    const result = await collection.update(id, input);
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
    if (!result.value) return NextResponse.json({ error: "Record not found." }, { status: 404 });
    return NextResponse.json({ record: result.value });
  } catch (cause) {
    if (isDuplicateKeyError(cause)) {
      return NextResponse.json({ error: "That slug or order code is already in use." }, { status: 409 });
    }
    console.error(`Assignment 4 ${resource} record could not be updated.`, cause);
    return NextResponse.json({ error: "Could not update the record. Check the database connection." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { resource, id } = await params;
  const collection = getAssignment4Collection(resource);
  if (!collection) return NextResponse.json({ error: "Unknown table." }, { status: 404 });

  try {
    if (!(await collection.remove(id))) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }
    return NextResponse.json({ message: "Record deleted." });
  } catch (cause) {
    console.error(`Assignment 4 ${resource} record could not be deleted.`, cause);
    return NextResponse.json({ error: "Could not delete the record. Check the database connection." }, { status: 500 });
  }
}

function isDuplicateKeyError(cause: unknown): boolean {
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === 11000;
}
