import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/src/components/marketplace/ProductCard";
import { getShop, products } from "../../../lib/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: getShop(id)?.name ?? "Shop not found" };
}

export default async function ShopDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const shop = getShop(id);
  if (!shop) notFound();
  const shopProducts = products.filter((product) => product.shopId === shop.id);

  return (
    <main className="page-main">
      <div className="breadcrumbs"><Link href="/shops">Independent shops</Link><span>/</span><span>{shop.name}</span></div>
      <section className="shop-profile">
        <Image src={shop.logo} alt={`${shop.name} logo`} width={112} height={112} priority />
        <div><span className="eyebrow">{shop.featured ? "Featured independent shop" : "Independent shop"}</span><h1>{shop.name}</h1><p>{shop.description}</p></div>
      </section>
      <section className="content-section listing-section">
        <div className="section-heading"><div><span className="eyebrow">Selected with intention</span><h2>Shop the collection</h2></div><span className="subtle-count">{shopProducts.length} finds</span></div>
        {shopProducts.length ? (
          <div className="product-grid">{shopProducts.map((product) => <ProductCard key={product.id} product={product} shopName={shop.name} />)}</div>
        ) : <div className="empty-state"><h3>This shop is getting ready</h3><p>Check back soon for new finds.</p></div>}
      </section>
    </main>
  );
}
