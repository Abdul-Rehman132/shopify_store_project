import Image from "next/image";
import Link from "next/link";
import type { Shop } from "@/src/types/catalog";

export default function ShopCard({ shop }: { shop: Shop }) {
  return (
    <article className="shop-card">
      <Link className="shop-logo-link" href={`/shops/${shop.id}`}>
        <Image src={shop.logo} alt={`${shop.name} logo`} width={88} height={88} />
      </Link>
      <div className="shop-card-copy">
        {shop.featured && <span className="eyebrow">Featured shop</span>}
        <h3>
          <Link href={`/shops/${shop.id}`}>{shop.name}</Link>
        </h3>
        <p>{shop.description}</p>
        <Link className="text-link" href={`/shops/${shop.id}`}>
          Visit shop <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
