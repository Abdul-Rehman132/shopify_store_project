import productsData from "../../data/products.json";
import shopsData from "../../data/shops.json";
import type { Product, Shop } from "@/src/types/catalog";

export const products = productsData as Product[];
export const shops = shopsData as Shop[];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getShop(id: string) {
  return shops.find((shop) => shop.id === id);
}

export function getCategories() {
  return [...new Set(products.map((product) => product.category))].sort();
}

export function searchCatalog(query: string) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return { products: [], shops: [] };

  const matchingShops = shops.filter((shop) =>
    [shop.name, shop.description, ...shop.keywords].some((value) =>
      value.toLocaleLowerCase().includes(term),
    ),
  );
  const matchingShopIds = new Set(matchingShops.map((shop) => shop.id));
  const matchingProducts = products.filter((product) =>
    [
      product.name,
      product.description,
      product.category,
      ...product.tags,
    ].some((value) => value.toLocaleLowerCase().includes(term)) ||
    matchingShopIds.has(product.shopId),
  );

  const relatedShops = shops.filter(
    (shop) =>
      matchingShopIds.has(shop.id) ||
      matchingProducts.some((product) => product.shopId === shop.id),
  );

  return { products: matchingProducts, shops: relatedShops };
}
