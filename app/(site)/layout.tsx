import Masthead from "@/components/site/Masthead";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { getSiteSettings, getReviews, getProductCategories } from "@/lib/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://luxuryenterprises.com.np";

const WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function expandDayRange(day: string): string[] {
  const [start, end] = day.split(/[–-]/).map((s) => s.trim());
  const startIdx = WEEK_DAYS.indexOf(start);
  const endIdx = end ? WEEK_DAYS.indexOf(end) : -1;
  if (startIdx === -1 || endIdx === -1) return [day];

  const days: string[] = [];
  let i = startIdx;
  while (true) {
    days.push(WEEK_DAYS[i]);
    if (i === endIdx) break;
    i = (i + 1) % 7;
  }
  return days;
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [site, reviews, categories] = await Promise.all([
    getSiteSettings(),
    getReviews(),
    getProductCategories(),
  ]);
  const avgRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(reviews.length, 1);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: site.businessName,
    description: site.metaDescription,
    image: site.hero.image,
    telephone: site.phone,
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: "NP",
    },
    openingHoursSpecification: site.hours
      .filter((h) => h.time.toLowerCase() !== "closed")
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: expandDayRange(h.day),
        opens: h.time.split("–")[0]?.trim(),
        closes: h.time.split("–")[1]?.trim(),
      })),
    sameAs: [site.social.facebook, site.social.instagram].filter(Boolean),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avgRating.toFixed(1),
      reviewCount: reviews.length,
      bestRating: "5",
    },
    url: siteUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Masthead
        site={{
          businessName: site.businessName,
          phone: site.phone,
          phoneDisplay: site.phoneDisplay,
          whatsapp: site.whatsapp,
          email: site.email,
          address: site.address,
          hours: site.hours,
        }}
      />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer site={site} categories={categories} />
      <WhatsAppButton whatsapp={site.whatsapp} />
    </>
  );
}
