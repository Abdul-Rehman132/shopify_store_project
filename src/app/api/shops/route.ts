import { NextResponse } from "next/server";
import { shops } from "@/src/lib/catalog";

export async function GET() {
  return NextResponse.json({ shops });
}
