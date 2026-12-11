import type { Metadata } from "next";
import Link from "next/link";
import ShopCard from "@/src/components/marketplace/ShopCard";
import { shops } from "../../lib/catalog";

export const metadata: Metadata = { title: "Featured shops" };

export default function FeaturedShopsPage() {
  const featuredShops = shops.filter((shop) => shop.featured);
  return (
    <main className="page-main">
      <section className="page-intro">
        <span className="eyebrow">Meet the good people</span>
        <h1>Independent, with intention.</h1>
        <p>Get to know a few of the thoughtful shops bringing this collection together.</p>
        <div className="intro-meta"><span>{featuredShops.length} featured shops</span><Link href="/shops">See all shops →</Link></div>
      </section>
      <section className="content-section listing-section">
        <div className="shop-grid shop-grid-large">
          {featuredShops.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      </section>
    </main>
  );
}
