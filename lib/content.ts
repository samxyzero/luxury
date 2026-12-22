import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { CONTENT_TAGS } from "@/lib/cache-tags";
import type {
  SiteSettings,
  Product,
  Service,
  GalleryItem,
  Review,
  FaqItem,
  Partner,
  ProductCategory,
} from "@/types/content";
import fallbackSite from "@/content/fallback/site.json";
import fallbackProducts from "@/content/fallback/products.json";
import fallbackServices from "@/content/fallback/services.json";
import fallbackGallery from "@/content/fallback/gallery.json";
import fallbackReviews from "@/content/fallback/reviews.json";
import fallbackFaq from "@/content/fallback/faq.json";
import fallbackPartners from "@/content/fallback/partners.json";

type SiteSettingsRow = NonNullable<
  Awaited<ReturnType<typeof prisma.siteSettings.findUnique>>
>;

function mapSiteSettings(row: SiteSettingsRow): SiteSettings {
  return {
    businessName: row.businessName,
    tagline: row.tagline,
    metaDescription: row.metaDescription,
    phone: row.phone,
    phoneDisplay: row.phoneDisplay,
    whatsapp: row.whatsapp,
    email: row.email,
    address: {
      line1: row.addressLine1,
      area: row.addressArea,
      city: row.addressCity,
      postalCode: row.addressPostalCode,
      country: row.addressCountry,
      mapEmbedUrl: row.mapEmbedUrl,
      mapsUrl: row.mapsUrl,
    },
    hours: row.hours as unknown as SiteSettings["hours"],
    social: {
      facebook: row.socialFacebook,
      instagram: row.socialInstagram,
    },
    hero: {
      eyebrow: row.heroEyebrow,
      headline: row.heroHeadline,
      highlight: row.heroHighlight,
      subheadline: row.heroSubheadline,
      image: row.heroImage,
      ctaPrimaryLabel: row.heroCtaPrimaryLabel,
      ctaSecondaryLabel: row.heroCtaSecondaryLabel,
    },
    about: {
      eyebrow: row.aboutEyebrow,
      heading: row.aboutHeading,
      body: row.aboutBody,
      image: row.aboutImage,
      yearsExperience: row.aboutYearsExperience,
      highlights: row.aboutHighlights,
    },
    stats: row.stats as unknown as SiteSettings["stats"],
  };
}

/**
 * Connection-level failures rather than genuine query errors. Neon suspends
 * idle compute, so the first request after a quiet spell can land on a socket
 * the server has already closed — retrying wakes it and succeeds.
 */
const TRANSIENT_CODES = new Set([
  "P1001", // can't reach database server
  "P1002", // reached but timed out
  "P1017", // server has closed the connection
  "ECONNRESET",
  "ETIMEDOUT",
  "EPIPE",
]);

const TRANSIENT_MESSAGE =
  /server has closed the connection|connection terminated|connection is closed|socket hang up|timed out fetching a new connection|econnreset/i;

function isTransient(error: unknown): boolean {
  const code = (error as { code?: string })?.code;
  if (code && TRANSIENT_CODES.has(code)) return true;
  const message = error instanceof Error ? error.message : String(error);
  return TRANSIENT_MESSAGE.test(message);
}

/** A database read, retried once on a dropped connection. Throws on failure. */
async function withRetry<T>(label: string, run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (error) {
    if (!isTransient(error)) throw error;
    console.warn(`[content] ${label}: connection dropped, retrying…`);
    await new Promise((resolve) => setTimeout(resolve, 150));
    return run();
  }
}

/**
 * How long a cached read may be served before it is fetched again in the
 * background, as a safety net. Every admin save expires its tag at once
 * (lib/actions/*), so in practice an edit shows on the next visit.
 */
const REVALIDATE_SECONDS = 60 * 60;

/**
 * Three layers, fastest first:
 *
 * 1. React `cache`: one read per request, however many components ask (the
 *    site layout, the page and generateMetadata all want the settings).
 * 2. Next's data cache (`unstable_cache`), shared across requests and
 *    deployments' instances, tagged so an admin save expires exactly what it
 *    changed. Neon is only woken when something actually changed.
 * 3. The bundled snapshot in content/fallback, when the database is down.
 *
 * The fallback sits outside the cached function on purpose: a failed read
 * throws through `unstable_cache`, which never stores a throw, so a database
 * blip can never pin the snapshot into the cache for an hour.
 */
function cachedRead<Args extends unknown[], T>(
  label: string,
  tags: string[],
  run: (...args: Args) => Promise<T>,
  fallback: (...args: Args) => T
): (...args: Args) => Promise<T> {
  const fromCache = unstable_cache((...args: Args) => withRetry(label, () => run(...args)), [
    "content",
    label,
  ], {
    tags,
    revalidate: REVALIDATE_SECONDS,
  });

  return cache(async (...args: Args) => {
    try {
      return await fromCache(...args);
    } catch (error) {
      console.error(`[content] ${label}: falling back to static content —`, error);
      return fallback(...args);
    }
  });
}

export const getSiteSettings = cachedRead(
  "getSiteSettings",
  [CONTENT_TAGS.site],
  async (): Promise<SiteSettings> => {
    const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (!row) throw new Error("SiteSettings row not found in database");
    return mapSiteSettings(row);
  },
  () => fallbackSite as SiteSettings
);

/** Variants always travel with their product, ordered for display. */
const withVariants = {
  variants: { orderBy: { order: "asc" } },
} as const;

export const getProducts = cachedRead(
  "getProducts",
  [CONTENT_TAGS.products],
  async (): Promise<Product[]> => {
    const rows = await prisma.product.findMany({
      orderBy: { order: "asc" },
      include: withVariants,
    });
    return rows.map((r) => ({ ...r, idealFor: r.idealFor as Product["idealFor"] }));
  },
  () => (fallbackProducts as { items: Product[] }).items
);

/**
 * One product, found in the cached list rather than with its own query: the
 * list is already warm from the catalogue, so a product page costs nothing.
 */
export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
});

/**
 * Homepage selection. Falls back to the first `limit` products so the section
 * is never empty if nobody has flagged anything as featured yet.
 */
export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured);
  return (featured.length > 0 ? featured : products).slice(0, limit);
}

/** Derived from products rather than stored, so categories stay self-maintaining. */
export async function getProductCategories(): Promise<ProductCategory[]> {
  const products = await getProducts();
  const byName = new Map<string, ProductCategory>();
  for (const product of products) {
    const existing = byName.get(product.category);
    if (existing) {
      existing.count += 1;
    } else {
      byName.set(product.category, {
        name: product.category,
        count: 1,
        image: product.image,
      });
    }
  }
  return [...byName.values()];
}

export const getServices = cachedRead(
  "getServices",
  [CONTENT_TAGS.services],
  (): Promise<Service[]> => prisma.service.findMany({ orderBy: { order: "asc" } }),
  () => (fallbackServices as { items: Service[] }).items
);

export const getGallery = cachedRead(
  "getGallery",
  [CONTENT_TAGS.gallery],
  (): Promise<GalleryItem[]> => prisma.galleryItem.findMany({ orderBy: { order: "asc" } }),
  () => (fallbackGallery as { items: GalleryItem[] }).items
);

export const getReviews = cachedRead(
  "getReviews",
  [CONTENT_TAGS.reviews],
  (): Promise<Review[]> => prisma.review.findMany({ orderBy: { order: "asc" } }),
  () => (fallbackReviews as { items: Review[] }).items
);

export const getFaqs = cachedRead(
  "getFaqs",
  [CONTENT_TAGS.faqs],
  (): Promise<FaqItem[]> => prisma.faqItem.findMany({ orderBy: { order: "asc" } }),
  () => (fallbackFaq as { items: FaqItem[] }).items
);

export const getPartners = cachedRead(
  "getPartners",
  [CONTENT_TAGS.partners],
  (): Promise<Partner[]> => prisma.partner.findMany({ orderBy: { order: "asc" } }),
  () => (fallbackPartners as { items: Partner[] }).items
);
