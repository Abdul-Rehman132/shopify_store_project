"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { SearchResults } from "@/src/types/catalog";
import ProductCard from "./ProductCard";
import ShopCard from "./ShopCard";
import { pkrToUsd } from "@/src/lib/currency";

export default function SearchExperience({
  initialQuery,
  categories,
  suggestions,
}: {
  initialQuery: string;
  categories: string[];
  suggestions: string[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery.trim());
  const [results, setResults] = useState<SearchResults>({ products: [], shops: [] });
  const [loading, setLoading] = useState(Boolean(initialQuery.trim()));
  const [error, setError] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    if (!submittedQuery) {
      setResults({ products: [], shops: [] });
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetch(`/api/search?q=${encodeURIComponent(submittedQuery)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Search is temporarily unavailable.");
        return (await response.json()) as SearchResults;
      })
      .then(setResults)
      .catch((cause: unknown) => {
        if (cause instanceof Error && cause.name === "AbortError") return;
        setError("We couldn’t load search results. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [submittedQuery]);

  const visibleProducts = useMemo(() => {
    let filtered = results.products.filter(
      (product) =>
        (!category || product.category === category) &&
        (!minPrice || product.price >= pkrToUsd(Number(minPrice))) &&
        (!maxPrice || product.price <= pkrToUsd(Number(maxPrice))),
    );
    if (sort === "featured") {
      filtered = [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
    if (sort === "name") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [category, maxPrice, minPrice, results.products, sort]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanQuery = query.trim();
    setSubmittedQuery(cleanQuery);
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    router.replace(cleanQuery ? `/search?q=${encodeURIComponent(cleanQuery)}` : "/search");
  }

  return (
    <>
      <form className="search-form search-page-form" onSubmit={submitSearch}>
        <label className="sr-only" htmlFor="market-search">Search products and shops</label>
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          id="market-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “watch”, “shoes”, or “laptop”"
        />
        <button type="submit">Search</button>
      </form>

      {!submittedQuery ? (
        <div className="search-prompt">
          <p>Search across independent shops and thoughtfully picked products.</p>
          <div className="suggestion-row">
            {suggestions.map((term) => (
              <button
                className="suggestion-chip"
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  setSubmittedQuery(term);
                  router.replace(`/search?q=${encodeURIComponent(term)}`);
                }}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <section className="results-section">
          <div className="section-heading results-heading">
            <div>
              <span className="eyebrow">Search results</span>
              <h2>Results for “{submittedQuery}”</h2>
            </div>
            {!loading && !error && (
              <p>{results.products.length} products · {results.shops.length} shops</p>
            )}
          </div>

          <div className="filter-bar" aria-label="Filter search results">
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

          {loading && <p className="status-message" role="status">Finding good things…</p>}
          {error && <p className="status-message error-message" role="alert">{error}</p>}

          {!loading && !error && (
            <>
              {visibleProducts.length > 0 ? (
                <div className="product-grid">
                  {visibleProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      shopName={results.shops.find((shop) => shop.id === product.shopId)?.name}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h3>{results.products.length ? "No products match those filters" : "No products found just yet"}</h3>
                  <p>{results.products.length ? "Try a different category or price limit." : "Try a broader keyword or explore the full catalog."}</p>
                  <Link className="button-link button-secondary" href="/products">Browse all products</Link>
                </div>
              )}

              {results.shops.length > 0 && (
                <section className="search-shops">
                  <div className="section-heading">
                    <div><span className="eyebrow">Independent makers</span><h2>Shops to explore</h2></div>
                  </div>
                  <div className="shop-grid">
                    {results.shops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
                  </div>
                </section>
              )}
            </>
          )}
        </section>
      )}
    </>
  );
}
