import type { Metadata } from "next";
import Link from "next/link";
import ShopCard from "@/src/components/marketplace/ShopCard";
import { products, shops } from "@/src/lib/catalog";

export const metadata: Metadata = { title: "Independent shops" };

export default function ShopsPage() {
  return (
    <main className="page-main">
      <section className="page-intro">
        <span className="eyebrow">Meet your new favorites</span>
        <h1>Good shops, good people.</h1>
        <p>Every shop has its own point of view. Get to know the independent makers behind the finds.</p>
        <div className="intro-meta"><span>{shops.length} independent shops</span><Link href="/featured-shops">See featured shops →</Link></div>
      </section>
      <section className="content-section listing-section">
        <div className="shop-grid shop-grid-large">
          {shops.map((shop) => (
            <div key={shop.id} className="shop-listing-wrap">
              <ShopCard shop={shop} />
              <span className="shop-product-count">{products.filter((product) => product.shopId === shop.id).length} products</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
