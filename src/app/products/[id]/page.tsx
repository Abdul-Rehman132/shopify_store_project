import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/src/components/marketplace/ProductCard";
import { getProduct, getShop, products } from "../../../lib/catalog";
import { formatPKR } from "@/src/lib/currency";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return { title: product?.name ?? "Product not found" };
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  const shop = getShop(product.shopId);
  const moreFromShop = products.filter((item) => item.shopId === product.shopId && item.id !== product.id).slice(0, 3);

  return (
    <main className="page-main">
      <div className="breadcrumbs"><Link href="/products">Discover</Link><span>/</span><Link href={`/categories/${product.category.toLowerCase()}`}>{product.category}</Link><span>/</span><span>{product.name}</span></div>
      <section className="product-detail">
        <div className="detail-image">
          <Image src={product.image || "/images/products/field-watch.svg"} alt={product.name} width={960} height={720} priority />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category} · {product.trending ? "Trending find" : "Thoughtfully picked"}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPKR(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-tags">{product.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
          {shop && (
            <Link className="detail-shop" href={`/shops/${shop.id}`}>
              <Image src={shop.logo} alt="" width={54} height={54} />
              <span><small>From an independent shop</small><strong>{shop.name}</strong></span>
              <span className="detail-shop-arrow" aria-hidden="true">↗</span>
            </Link>
          )}
          <Link className="button-link detail-shop-button" href={`/shops/${product.shopId}`}>Explore this shop <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      {moreFromShop.length > 0 && (
        <section className="content-section">
          <div className="section-heading"><div><span className="eyebrow">From the same shop</span><h2>More to discover</h2></div></div>
          <div className="product-grid">
            {moreFromShop.map((item) => <ProductCard key={item.id} product={item} shopName={shop?.name} />)}
          </div>
        </section>
      )}
    </main>
  );
}
