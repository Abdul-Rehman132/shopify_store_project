import type { Metadata } from "next";
import Link from "next/link";
import CatalogExplorer from "@/src/components/marketplace/CatalogExplorer";
import { getCategories, products } from "@/src/lib/catalog";

export const metadata: Metadata = { title: "Discover products" };

export default function ProductsPage() {
  return (
    <main className="page-main">
      <section className="page-intro">
        <span className="eyebrow">The collection</span>
        <h1>Good things, all together.</h1>
        <p>Useful, well-made, and a little unexpected. Find your next favorite from independent shops.</p>
        <div className="intro-meta"><span>{products.length} considered finds</span><Link href="/search">Looking for something specific? Search →</Link></div>
      </section>
      <section className="content-section listing-section">
        <CatalogExplorer categories={getCategories()} />
      </section>
    </main>
  );
}
