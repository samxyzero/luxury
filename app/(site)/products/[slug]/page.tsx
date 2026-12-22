import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import Breadcrumb from "@/components/site/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import PinButton from "@/components/site/PinButton";
import ProductCard from "@/components/catalogue/ProductCard";
import RecentlyViewed from "@/components/catalogue/RecentlyViewed";
import { getSiteSettings, getProducts, getProductBySlug } from "@/lib/content";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { truncate } from "@/lib/format";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: true },
    };
  }

  return pageMetadata({
    title: product.name,
    description: truncate(product.shortDescription ?? product.description, 300),
    path: `/products/${product.slug}`,
    image: product.image,
    keywords: [
      product.name,
      product.category,
      `${product.name} Pokhara`,
      `${product.name} Nepal`,
      `hotel ${product.name.toLowerCase()} Nepal`,
      `${product.category} Nepal`,
    ],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, site, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getSiteSettings(),
    getProducts(),
  ]);

  if (!product) notFound();

  const related = allProducts
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  const variants = product.variants ?? [];
  const highlights = product.highlights ?? [];
  const homesPoints = product.homesPoints ?? [];
  const hotelsPoints = product.hotelsPoints ?? [];
  const hasSplit = Boolean(product.homesSummary || product.hotelsSummary);

  const enquire = (context: string) =>
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      `Hi ${site.businessName}, I'd like a quote for ${product.name} (${context}).`,
    )}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription ?? product.description,
    image: product.image,
    category: product.category,
    url: `${siteUrl}/products/${product.slug}`,
    brand: { "@type": "Brand", name: site.businessName },
    ...(product.material ? { material: product.material } : {}),
    ...(variants.length > 0
      ? {
          hasVariant: variants.map((v) => ({
            "@type": "Product",
            name: `${product.name} — ${v.name}${v.size ? ` (${v.size})` : ""}`,
            ...(v.sku ? { sku: v.sku } : {}),
          })),
        }
      : {}),
    offers: {
      "@type": "Offer",
      availability:
        product.inStock === false
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      priceCurrency: product.currency ?? "NPR",
      seller: { "@type": "Organization", name: site.businessName },
      url: `${siteUrl}/products/${product.slug}`,
    },
  };

  const saved = {
    slug: product.slug,
    name: product.name,
    category: product.category,
    image: product.image,
  };

  const sides = [
    {
      key: "homes",
      label: "For homes",
      summary: product.homesSummary,
      points: homesPoints,
      cta: "Enquire for my home",
      context: "for my home",
    },
    {
      key: "hotels",
      label: "For hotels, resorts and apartments",
      summary: product.hotelsSummary,
      points: hotelsPoints,
      cta: "Enquire for a property",
      context: "for a property",
    },
  ].filter((side) => side.summary);

  return (
    <>
      <JsonLd data={productJsonLd} />

      <section
        aria-labelledby="product-title"
        className="frame grid gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-8"
      >
        <figure className="mat self-start lg:sticky lg:top-28 lg:col-span-7">
          <ViewTransition
            name={`range-photo-${product.slug}`}
            share="morph"
            default="none"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={1200}
              height={1500}
              priority
              fetchPriority="high"
              sizes="(min-width: 1440px) 800px, (min-width: 1024px) 56vw, 100vw"
              quality={75}
              className="photo fold-photo aspect-4/5 w-full object-cover"
            />
          </ViewTransition>
        </figure>

        <article className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
          <Breadcrumb
            trail={[
              { name: "Products", path: "/products" },
              { name: product.name, path: `/products/${product.slug}` },
            ]}
          />
          <hgroup className="flex flex-col gap-3">
            <h1 id="product-title" className="text-display-s">
              {product.name}
            </h1>
            <p className="text-muted">
              {product.category}, for {product.idealFor.toLowerCase()}.{" "}
              {product.inStock === false ? "Made to order" : "In stock"}
            </p>
          </hgroup>

          <p className="text-lg text-ink-2">{product.description}</p>

          {highlights.length > 0 && (
            <ul className="ruled text-ink">
              {highlights.map((item) => (
                <li key={item} className="py-3">
                  {item}
                </li>
              ))}
            </ul>
          )}

          <section aria-label="Enquire" className="flex flex-col gap-5">
            <p className="flex flex-wrap items-center gap-4">
              <a
                href={enquire("general enquiry")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                <MessageCircle
                  aria-hidden
                  className="size-4"
                  strokeWidth={1.5}
                />
                Enquire on WhatsApp
              </a>
              <PinButton range={saved} />
            </p>
            <p className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <a
                href={`tel:${site.phone}`}
                className="link inline-flex items-center gap-2"
              >
                <Phone aria-hidden className="size-4" strokeWidth={1.5} />
                <data value={site.phone} className="num">
                  {site.phoneDisplay}
                </data>
              </a>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-2"
              >
                <MapPin aria-hidden className="size-4" strokeWidth={1.5} />
                See it in our {site.address.city} showroom
              </a>
            </p>
          </section>
        </article>
      </section>

      <nav
        aria-label="Ask about this range"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-rule bg-paper px-4 py-3 lg:hidden"
      >
        <a
          href={enquire("general enquiry")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solid min-h-12 flex-1"
        >
          <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
          Ask on WhatsApp
        </a>
        <a href={`tel:${site.phone}`} aria-label={`Call ${site.phoneDisplay}`} className="round-button shrink-0">
          <Phone aria-hidden className="size-4" strokeWidth={1.5} />
        </a>
      </nav>

      {hasSplit && sides.length > 0 && (
        <section
          aria-labelledby="sides-title"
          className="border-y border-rule bg-paper-2"
        >
          <section className="frame section-gap-s">
            <h2 id="sides-title">
              What we stock for homes, and what we stock for properties
            </h2>
            <ul className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-8">
              {sides.map((side) => (
                <li
                  key={side.key}
                  className="flex flex-col gap-5 border-t border-accent pt-6"
                >
                  <h3 className="text-2xl">{side.label}</h3>
                  <p className="max-w-prose text-ink-2">{side.summary}</p>
                  {side.points.length > 0 && (
                    <ul className="ruled max-w-md text-ink">
                      {side.points.map((point) => (
                        <li key={point} className="py-3">
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-auto pt-2">
                    <a
                      href={enquire(side.context)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {side.cta}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </section>
      )}

      {(variants.length > 0 || product.material || product.care) && (
        <section
          aria-labelledby="specs-title"
          className="frame section-gap-s grid gap-12 lg:grid-cols-12 lg:gap-8"
        >
          <h2 id="specs-title" className="visually-hidden">
            Specifications
          </h2>
          {variants.length > 0 && (
            <section className="lg:col-span-7">
              <table className="w-full border-collapse text-left">
                <caption className="pb-4 text-left font-display text-3xl font-normal text-ink">
                  Sizes and options
                </caption>
                <thead className="border-b border-ink text-sm text-muted">
                  <tr>
                    {["Option", "Size", "Availability"].map((head) => (
                      <th
                        key={head}
                        scope="col"
                        className="py-3 pr-4 font-normal"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {variants.map((variant) => (
                    <tr key={variant.id} className="border-b border-rule">
                      <th
                        scope="row"
                        className="py-4 pr-4 font-display text-lg font-normal text-ink"
                      >
                        {variant.name}
                      </th>
                      <td className="num py-4 pr-4 text-ink-2">
                        {variant.size ?? ""}
                      </td>
                      <td
                        className={`py-4 ${variant.inStock ? "text-ink" : "text-muted"}`}
                      >
                        {variant.inStock ? "In stock" : "To order"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {(product.material || product.care) && (
            <dl className="ruled flex flex-col lg:col-span-4 lg:col-start-9">
              {product.material && (
                <section className="flex flex-col gap-2 py-5">
                  <dt className="text-sm text-muted">Materials and quality</dt>
                  <dd className="text-ink-2">{product.material}</dd>
                </section>
              )}
              {product.care && (
                <section className="flex flex-col gap-2 py-5">
                  <dt className="text-sm text-muted">Care</dt>
                  <dd className="text-ink-2">{product.care}</dd>
                </section>
              )}
            </dl>
          )}
        </section>
      )}

      {related.length > 0 && (
        <section
          aria-labelledby="related-title"
          className="frame section-gap-s"
        >
          <header className="flex flex-wrap items-end justify-between gap-4 border-t border-ink pt-6">
            <h2 id="related-title" className="text-3xl">
              More in {product.category}
            </h2>
            <Link href="/products" className="link text-sm">
              All Products
            </Link>
          </header>
          <ul className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id} className="flex">
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <RecentlyViewed current={saved} />
    </>
  );
}
