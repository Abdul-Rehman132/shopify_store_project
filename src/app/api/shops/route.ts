import { NextResponse } from "next/server";
import { shops } from "../../../lib/catalog";

export async function GET() {
  return NextResponse.json({ shops });
}
