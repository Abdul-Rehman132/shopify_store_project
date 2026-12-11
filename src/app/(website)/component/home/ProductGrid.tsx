import type { Product } from "@/src/types/product";
import ProductCard from "./ProductCard";
import styles from "./Home.module.css";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className={styles.grid}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}