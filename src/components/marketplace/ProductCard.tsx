import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/src/types/catalog";
import { formatPKR } from "@/src/lib/currency";

export default function ProductCard({
  product,
  shopName,
}: {
  product: Product;
  shopName?: string;
}) {
  return (
    <article className="product-card">
      <Link
        className="product-card-image"
        href={`/products/${product.id}`}
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image || "/images/products/field-watch.svg"}
          alt={product.name}
          width={640}
          height={480}
          sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 25vw"
        />
        {product.trending && <span className="product-badge">Trending</span>}
      </Link>
      <div className="product-card-copy">
        <div className="product-card-meta">
          <span>{product.category}</span>
          <strong>{formatPKR(product.price)}</strong>
        </div>
        <h3>
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p>{product.description}</p>
        <Link className="product-shop-link" href={`/shops/${product.shopId}`}>
          {shopName ?? product.shopName ?? "Discover the shop"} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
