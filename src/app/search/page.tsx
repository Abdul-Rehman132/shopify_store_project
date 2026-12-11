import type { Metadata } from "next";
import keywords from "../../../data/keywords.json";
import SearchExperience from "@/src/components/marketplace/SearchExperience";
import { getCategories } from "@/src/lib/catalog";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  return (
    <main className="page-main">
      <section className="page-intro search-intro">
        <span className="eyebrow">The good-find finder</span>
        <h1>Let curiosity lead.</h1>
        <p>Search products, makers, and little details that make a find feel just right.</p>
        <SearchExperience initialQuery={q} categories={getCategories()} suggestions={keywords} />
      </section>
    </main>
  );
}
