import Image from "next/image";
import type { SiteSettings } from "@/types/content";

/**
 * The page opens on a furnished room, full screen and untinted, the
 * photograph settling in. The head, one sentence and two ways in sit on a
 * solid navy panel at its foot, so the type reads without darkening the room.
 */
export default function Hero({ site }: { site: SiteSettings }) {
  const { hero } = site;
  const quoteHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi ${site.businessName}, I'd like to get a quote.`,
  )}`;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-height relative isolate flex overflow-clip on-ink"
    >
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

      <section className="frame flex w-full flex-col justify-end pt-32 pb-16 sm:pb-20 lg:pb-24">
        <article className="on-band rise flex max-w-3xl flex-col gap-6 p-7 sm:p-10 lg:p-12">
          <hr aria-hidden className="w-16 border-t-2 border-brass" />
          <h1
            id="hero-title"
            className="text-display-s max-w-none text-paper"
          >
            {hero.headline} {hero.highlight}
          </h1>
          <p className="hidden max-w-xl text-lg text-on-ink-2 sm:block">
            {hero.subheadline}
          </p>
          <p className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brass"
            >
              {hero.ctaPrimaryLabel}
            </a>
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-on-ink text-sm"
            >
              {hero.ctaSecondaryLabel}
            </a>
          </p>
        </article>
      </section>
    </section>
  );
}
