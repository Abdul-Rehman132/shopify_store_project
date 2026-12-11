import type { Product } from "@/src/types/product";
import styles from "./Home.module.css";

export default function ProductCard({ product }: { product: Product }) {
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.currency,
  }).format(product.price);

  return (
    <article className={styles.card}>
      <div className={styles.cardImg}>
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.imageUrl} alt={product.imageAlt} loading="lazy" />
        ) : (
          <div className={styles.noImg}>No image</div>
        )}
      </div>
      <h3 className={styles.cardTitle}>{product.title}</h3>
      <p className={styles.cardDesc}>{product.description}</p>
      <p className={styles.cardPrice}>{price}</p>
    </article>
  );
}