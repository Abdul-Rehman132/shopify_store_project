import type { Metadata } from "next";
import Link from "next/link";
import { getCategories, products } from "../../lib/catalog";

export const metadata: Metadata = { title: "Categories" };

const categoryDetails: Record<string, string> = {
  Accessories: "Finishing touches and everyday pieces designed to go wherever you do.",
  Home: "Small comforts, useful objects, and little rituals for your space.",
  Outdoors: "Reliable companions for fresh air, open roads, and weekends away.",
  Style: "Comfort-first pieces with a point of view, made to move with you.",
  Tech: "Thoughtful tools and audio gear for work, play, and everything between.",
};

export default function CategoriesPage() {
  return (
    <main className="page-main">
      <section className="page-intro">
        <span className="eyebrow">Follow a feeling</span>
        <h1>Find your kind of good.</h1>
        <p>Start with what you love. There’s always something new to notice.</p>
      </section>
      <section className="content-section category-grid-section">
        <div className="category-card-grid">
          {getCategories().map((category, index) => {
            const count = products.filter((product) => product.category === category).length;
            return (
              <Link className={`category-card category-card-${index % 5}`} href={`/categories/${encodeURIComponent(category.toLowerCase())}`} key={category}>
                <span className="category-card-number">0{index + 1}</span>
                <span className="category-card-arrow" aria-hidden="true">↗</span>
                <div><h2>{category}</h2><p>{categoryDetails[category]}</p><span className="category-card-count">{count} finds</span></div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
