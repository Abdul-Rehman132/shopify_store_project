import { NextResponse } from "next/server";
import { getShop, products } from "../../../../../lib/catalog";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!getShop(id)) {
    return NextResponse.json({ error: "Shop not found" }, { status: 404 });
  }
  return NextResponse.json({
    products: products.filter((product) => product.shopId === id),
  });
}
