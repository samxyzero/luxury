import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import RangeRail from "@/components/home/RangeRail";
import TwoRanges from "@/components/home/TwoRanges";
import RecentWork from "@/components/home/RecentWork";
import Process from "@/components/home/Process";
import Reviews from "@/components/home/Reviews";
import Visit from "@/components/home/Visit";
import { getSiteSettings, getProducts, getFeaturedProducts, getGallery, getReviews } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return pageMetadata({
    title: `${site.businessName} | ${site.tagline}`,
    description: site.metaDescription,
    path: "/",
    image: site.hero.image,
    // Already contains the business name — don't run it through the template.
    absoluteTitle: true,
  });
}

/**
 * The page a visitor uses to decide to come in: the showroom photograph with
 * the hours and the street, the ranges as sample strips, the two sides of the
 * business, the latest room, how the work runs, what customers said, and the
 * visit itself. Photographs and paper alternate; no two photograph-led
 * sections touch.
 */
export default async function Home() {
  const [site, products, featured, gallery, reviews] = await Promise.all([
    getSiteSettings(),
    getProducts(),
    getFeaturedProducts(6),
    getGallery(),
    getReviews(),
  ]);

  return (
    <>
      <Hero site={site} />
      <RangeRail
        total={products.length}
        ranges={featured.map((p) => ({
          slug: p.slug,
          name: p.name,
          category: p.category,
          idealFor: p.idealFor,
          summary: p.shortDescription ?? p.description,
          image: p.image,
        }))}
      />
      <TwoRanges />
      <RecentWork items={gallery.slice(0, 3)} />
      <Process />
      <Reviews reviews={reviews} mapsUrl={site.address.mapsUrl} />
      <Visit site={site} />
    </>
  );
}
