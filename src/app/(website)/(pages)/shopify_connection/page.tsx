import Link from "next/link";

export default function ShopifyConnectionPage() {
  return (
    <main className="page-main">
      <section className="page-intro">
        <span className="eyebrow">Local-first demo</span>
        <h1>No external store connection.</h1>
        <p>Foundry reads its products and shops from local JSON files for this university project. It does not use Shopify APIs, store credentials, or live commerce services.</p>
        <Link className="button-link" href="/products">Explore local products <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}