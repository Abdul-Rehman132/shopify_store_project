import { NextResponse } from "next/server";
import { getShop, products, searchCatalog } from "../../../lib/catalog";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get("q")?.trim() ?? "";
  const category = params.get("category")?.trim().toLocaleLowerCase();
  const minPrice = Number(params.get("minPrice") ?? 0);
  const maxPrice = Number(params.get("maxPrice") ?? Number.POSITIVE_INFINITY);
  const sort = params.get("sort") ?? "featured";
  const source = query ? searchCatalog(query).products : products;
  let result = source.filter(
    (product) =>
      (!category || product.category.toLocaleLowerCase() === category) &&
      product.price >= minPrice &&
      product.price <= maxPrice,
  );

  if (sort === "featured") {
    result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
  if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));

  return NextResponse.json({
    products: result.map((product) => ({
      ...product,
      shopName: getShop(product.shopId)?.name ?? "Independent shop",
    })),
  });
}