import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import PinButton from "@/components/site/PinButton";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/content";

interface ProductCardProps {
  product: Product;
  /**
   * Swaps the card copy to the matching range. Most products serve both
   * audiences, so the useful thing a filter can do is change what it says
   * about each one, not just hide the two hotel-only lines.
   */
  audience?: "all" | "homes" | "hotels";
  /** The first row loads eagerly; the rest wait for the scroll. */
  isAboveFold?: boolean;
}

/**
 * A range in the catalogue: the photograph hung on a mat, its wall label (the
 * object in ink, what it is for in muted), a line of copy, and the two things
 * to do with it.
 */
export default function ProductCard({
  product,
  audience = "all",
  isAboveFold,
}: ProductCardProps) {
  const copy =
    (audience === "homes" ? product.homesSummary : null) ??
    (audience === "hotels" ? product.hotelsSummary : null) ??
    product.shortDescription ??
    product.description;

  return (
    <article data-reveal="up" className="flex flex-col gap-5">
      <Link
        href={`/products/${product.slug}`}
        className="mat lean block"
        tabIndex={-1}
        aria-hidden
      >
        <ViewTransition
          name={`range-photo-${product.slug}`}
          share="morph"
          default="none"
        >
          <Image
            src={product.image}
            alt=""
            width={640}
            height={800}
            sizes="(min-width: 1440px) 420px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
            quality={75}
            priority={isAboveFold}
            className="photo aspect-4/5 w-full object-cover"
          />
        </ViewTransition>
      </Link>
      <header className="flex flex-col gap-1">
        <h3 className="text-xl sm:text-2xl">
          <Link href={`/products/${product.slug}`} className="quiet-link">
            {product.name}
          </Link>
        </h3>
        <p className="text-sm text-muted">
          {product.category}, for {product.idealFor.toLowerCase()}
        </p>
        {product.basePrice != null && product.basePrice > 0 && (
          <p className="text-sm text-ink">
            From <data value={product.basePrice} className="num">{formatPrice(product.basePrice, product.currency)}</data>
          </p>
        )}
      </header>
      <p className="line-clamp-3 text-ink-2">{copy}</p>
      <p className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <Link href={`/products/${product.slug}`} className="link">
          View details
        </Link>
        <PinButton
          look="link"
          range={{
            slug: product.slug,
            name: product.name,
            category: product.category,
            image: product.image,
          }}
        />
      </p>
    </article>
  );
}
