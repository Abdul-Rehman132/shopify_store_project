import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/src/components/marketplace/ProductCard";
import ShopCard from "@/src/components/marketplace/ShopCard";
import { getShop, products, shops } from "@/src/lib/catalog";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">A better kind of browsing</span>
            <h1>Find good things.<br /><em>Meet the people behind them.</em></h1>
            <p>Explore thoughtful finds from independent shops, all in one easy place.</p>
            <div className="hero-actions">
              <Link className="button-link" href="/products">Explore the collection <span aria-hidden="true">→</span></Link>
              <Link className="hero-secondary-link" href="/shops">Meet the shops</Link>
            </div>
            <div className="hero-proof"><span className="proof-dot" /> Curated with care, discovered locally</div>
          </div>
          <div className="hero-art">
            <div className="hero-image-frame">
              <Image src="/images/products/field-watch.svg" alt="Illustration of the Everyday Field Watch" width={640} height={480} priority />
            </div>
            <div className="floating-note"><span>01 / EDITOR’S PICK</span><strong>Good things, built to last.</strong></div>
            <span className="hero-sparkle sparkle-one">✳</span>
            <span className="hero-sparkle sparkle-two">✳</span>
          </div>
        </div>
        <div className="hero-bottom-line"><span>Curious by nature</span><span>Thoughtful by design</span><span>Independent by choice</span></div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><span className="eyebrow">A few good finds</span><h2>Worth a closer look</h2></div>
          <Link className="text-link" href="/products">See all products <span aria-hidden="true">→</span></Link>
        </div>
        <div className="product-grid">
          {products.filter((product) => product.featured).slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} shopName={getShop(product.shopId)?.name} />
          ))}
        </div>
      </section>

      <section className="category-banner">
        <div><span className="eyebrow">Curiosity starts here</span><h2>What are you in the mood to find?</h2></div>
        <div className="category-pills">
          {["Tech", "Style", "Home", "Outdoors", "Accessories"].map((category) => (
            <Link className="category-pill" href={`/categories/${encodeURIComponent(category.toLowerCase())}`} key={category}>
              {category}<span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><span className="eyebrow">People with a point of view</span><h2>Independent, by design</h2></div>
          <Link className="text-link" href="/shops">Meet every shop <span aria-hidden="true">→</span></Link>
        </div>
        <div className="shop-grid">
          {shops.filter((shop) => shop.featured).slice(0, 3).map((shop) => <ShopCard key={shop.id} shop={shop} />)}
        </div>
      </section>
    </main>
  );
}
