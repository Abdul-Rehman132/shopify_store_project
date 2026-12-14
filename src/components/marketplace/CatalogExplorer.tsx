"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/src/types/catalog";
import ProductCard from "./ProductCard";
import { pkrToUsd } from "@/src/lib/currency";

export default function CatalogExplorer({ categories }: { categories: string[] }) {
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("featured");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({ sort });
    if (category) params.set("category", category);
    if (minPrice) params.set("minPrice", String(pkrToUsd(Number(minPrice))));
    if (maxPrice) params.set("maxPrice", String(pkrToUsd(Number(maxPrice))));
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetch(`/api/products?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Catalog is temporarily unavailable.");
        return (await response.json()) as { products: Product[] };
      })
      .then((data) => setProducts(data.products))
      .catch((cause: unknown) => {
        if (cause instanceof Error && cause.name === "AbortError") return;
        setError("We couldn’t load the catalog. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [category, maxPrice, minPrice, sort]);

  return (
    <>
      <div className="filter-bar" aria-label="Filter products">
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Min price (PKR)
          <input
            type="number"
            min="0"
            inputMode="decimal"
            placeholder="No limit"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
          />
        </label>
        <label>
          Max price (PKR)
          <input
            type="number"
            min="0"
            inputMode="decimal"
            placeholder="No limit"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
          />
        </label>
        <label>
          Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>
      {loading && <p className="status-message" role="status">Loading products…</p>}
      {error && <p className="status-message error-message" role="alert">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <div className="empty-state"><h3>No products match those filters</h3><p>Try changing your category or price limit.</p></div>
      )}
      {!loading && !error && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} shopName={product.shopName} />
          ))}
        </div>
      )}
    </>
  );
}
