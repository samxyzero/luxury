import Image from "next/image";
import { isClosed, spokenRange } from "@/lib/format";
import type { SiteSettings } from "@/types/content";

/**
 * A poster: the photograph full bleed, and at its base a paper plate in cotton
 * stock carrying the head, one sentence, the hours and the street (people
 * come to this page to visit), and the two ways to start.
 */
export default function Hero({ site }: { site: SiteSettings }) {
  const { hero } = site;
  const quoteHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi ${site.businessName}, I'd like to get a quote.`
  )}`;

  return (
    <section aria-labelledby="hero-title" className="relative lg:hero-height">
      <figure className="relative aspect-4/5 w-full sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src={hero.image}
          alt="A bedroom furnished by Luxury Enterprises"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={75}
          className="photo object-cover"
        />
      </figure>

      <section className="frame relative lg:absolute lg:inset-x-0 lg:bottom-0">
        <article className="stock plate-in -mt-24 flex max-w-xl flex-col gap-6 p-8 sm:p-10 lg:mt-0 lg:mb-10">
          <h1 id="hero-title" className="text-display-s">
            {hero.headline} {hero.highlight}
          </h1>
          <p className="text-ink-2">{hero.subheadline}</p>

          <dl className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3 border-t border-rule pt-5 text-sm">
            <dt className="visually-hidden">Open</dt>
            <dd className="flex flex-col text-ink">
              {site.hours.map((row) => (
                <small key={row.day} className={isClosed(row.time) ? "text-sm whitespace-nowrap text-muted" : "text-sm whitespace-nowrap"}>
                  {spokenRange(row.day)}, {isClosed(row.time) ? "closed" : spokenRange(row.time)}
                </small>
              ))}
            </dd>
            <dt className="visually-hidden">Showroom</dt>
            <dd>
              <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
                {site.address.line1}, {site.address.city}
              </a>
            </dd>
          </dl>

          <p className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="btn">
              {hero.ctaPrimaryLabel}
            </a>
            <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link text-sm">
              {hero.ctaSecondaryLabel}
            </a>
          </p>
        </article>
      </section>
    </section>
  );
}
