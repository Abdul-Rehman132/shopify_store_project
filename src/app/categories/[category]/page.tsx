import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/src/components/marketplace/ProductCard";
import { getCategories, getShop, products } from "../../../lib/catalog";

function findCategory(slug: string) {
  return getCategories().find((category) => category.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  return { title: findCategory(category) ?? "Category not found" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = findCategory(slug);
  if (!category) notFound();
  const categoryProducts = products.filter((product) => product.category === category);

  return (
    <main className="page-main">
      <div className="breadcrumbs"><Link href="/categories">Categories</Link><span>/</span><span>{category}</span></div>
      <section className="page-intro category-intro">
        <span className="eyebrow">Browse by category</span>
        <h1>{category}, thoughtfully found.</h1>
        <p>A considered collection of {category.toLowerCase()} finds from independent shops.</p>
        <div className="intro-meta"><span>{categoryProducts.length} finds</span><Link href="/categories">Explore other categories →</Link></div>
      </section>
      <section className="content-section listing-section">
        <div className="product-grid">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} shopName={getShop(product.shopId)?.name} />
          ))}
        </div>
      </section>
    </main>
  );
}
