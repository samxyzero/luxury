import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import RangeRail from "@/components/home/RangeRail";
import RangeBand from "@/components/home/RangeBand";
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
 * The page a visitor uses to decide to come in: drapery parting on a furnished
 * room, every range drifting past at poster scale, the ranges to choose from,
 * two doors (homes, hotels), the latest rooms, how the work runs with the
 * house's figures, one review at a time, and the visit itself.
 */
export default async function Home() {
  const [site, products, featured, gallery, reviews] = await Promise.all([
    getSiteSettings(),
    getProducts(),
    getFeaturedProducts(6),
    getGallery(),
    getReviews(),
  ]);

  // One home and one hotel open the two doors; the finished rooms are the rest.
  const homes = gallery.find((g) => g.category === "Homes");
  const hotels = gallery.find((g) => g.category === "Hotels");
  const finished = gallery.filter((g) => g !== homes && g !== hotels);

  return (
    <>
      <Hero site={site} />
      <RangeBand ranges={products.map((p) => ({ slug: p.slug, name: p.name, image: p.image }))} />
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
      <TwoRanges
        homesImage={homes?.image}
        hotelsImage={hotels?.image}
      />
      <RecentWork items={finished.slice(0, 3)} />
      <Process stats={site.stats} />
      <Reviews reviews={reviews} mapsUrl={site.address.mapsUrl} />
      <Visit site={site} />
    </>
  );
}
