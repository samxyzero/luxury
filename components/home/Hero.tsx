import Image from "next/image";
import { isClosed, spokenRange } from "@/lib/format";
import type { SiteSettings } from "@/types/content";

/**
 * The page opens the way the showroom does: drawn drapery parts to show a
 * furnished room, full screen, and the head rises over the foot of the
 * photograph. One sentence, two ways in, and the hours in a corner.
 */
export default function Hero({ site }: { site: SiteSettings }) {
  const { hero } = site;
  const quoteHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi ${site.businessName}, I'd like to get a quote.`
  )}`;
  const open = site.hours.find((row) => !isClosed(row.time));

  return (
    <section aria-labelledby="hero-title" className="hero-height scrim relative isolate flex overflow-clip on-ink">
      <figure className="absolute inset-0 -z-10">
        <Image
          src={hero.image}
          alt="A bedroom furnished by Luxury Enterprises"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={75}
          className="photo settle object-cover"
        />
      </figure>
      <figure aria-hidden className="absolute inset-0 -z-10 bg-ink/30 lg:hidden" />
      <figure aria-hidden className="drape drape-left" />
      <figure aria-hidden className="drape drape-right" />

      <section className="frame flex w-full flex-col justify-end gap-10 pt-32 pb-24 lg:flex-row lg:items-end lg:justify-between lg:pb-28">
        <article className="flex max-w-4xl flex-col gap-6">
          <h1 id="hero-title" className="rise rise-1 text-display max-w-none text-paper">
            {hero.headline} {hero.highlight}
          </h1>
          <p className="rise rise-2 hidden max-w-lg text-lg sm:block text-on-ink-2">{hero.subheadline}</p>
          <p className="rise rise-3 flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
            <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="btn btn-on-ink">
              {hero.ctaPrimaryLabel}
            </a>
            <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-on-ink text-sm">
              {hero.ctaSecondaryLabel}
            </a>
          </p>
        </article>

        {open && (
          <p className="rise rise-3 flex flex-col gap-1 text-sm text-on-ink-2 lg:items-end lg:text-right">
            <small className="text-sm text-on-ink-2">Open {spokenRange(open.day)}</small>
            <strong className="font-display text-2xl font-light whitespace-nowrap text-paper">{spokenRange(open.time)}</strong>
            <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-on-ink">
              {site.address.line1}, {site.address.city}
            </a>
          </p>
        )}
      </section>
    </section>
  );
}
