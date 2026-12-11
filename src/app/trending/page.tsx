import type { Metadata } from "next";
import ProductCard from "@/src/components/marketplace/ProductCard";
import { getShop, products } from "@/src/lib/catalog";

export const metadata: Metadata = { title: "Trending finds" };

export default function TrendingPage() {
  const trending = products.filter((product) => product.trending);
  return (
    <main className="page-main">
      <section className="page-intro">
        <span className="eyebrow">A little momentum</span>
        <h1>Finding their way to more people.</h1>
        <p>Popular picks getting a little extra love from curious browsers.</p>
        <div className="intro-meta"><span>{trending.length} trending finds</span></div>
      </section>
      <section className="content-section listing-section">
        <div className="product-grid">
          {trending.map((product) => <ProductCard key={product.id} product={product} shopName={getShop(product.shopId)?.name} />)}
        </div>
      </section>
    </main>
  );
}
