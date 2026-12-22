import { MapPin, MessageCircle, Phone } from "lucide-react";
import Timetable from "@/components/site/Timetable";
import type { SiteSettings } from "@/types/content";

/**
 * Where the page ends, because it is what the visitor came for: the three
 * ways to start a conversation on the left, and on the right the showroom
 * itself as a card from the counter, with its street and its hours.
 */
export default function Visit({ site }: { site: SiteSettings }) {
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi ${site.businessName}, I'd like to talk about furnishing a space.`
  )}`;

  return (
    <section aria-labelledby="visit-title" className="frame section-gap">
      <section className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <header data-reveal="up" className="flex flex-col gap-8 lg:col-span-6">
          <h2 id="visit-title">Tell us about your space</h2>
          <p className="lead max-w-xl text-ink-2">
            One room or an entire property: send a message and we&apos;ll come back with fabric options,
            timelines and a clear quote. No obligation.
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
                Get a quote
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone}`} className="link inline-flex min-h-11 items-center gap-2 text-sm">
                <Phone aria-hidden className="size-4" strokeWidth={1.5} />
                <data value={site.phone} className="num">{site.phoneDisplay}</data>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center text-sm">
                Email us
              </a>
            </li>
          </ul>
        </header>

        <article aria-labelledby="visit-showroom" data-reveal="up" className="step-2 stock flex flex-col gap-8 p-7 sm:p-12 lg:col-span-5 lg:col-start-8">
          <header className="flex flex-col gap-2">
            <h3 id="visit-showroom" className="font-body text-sm font-normal tracking-normal text-muted">
              The showroom
            </h3>
            <address className="flex flex-col gap-1 not-italic">
              <strong className="font-display text-2xl font-normal text-ink sm:text-3xl">
                {site.address.line1}, {site.address.city}
              </strong>
              <small className="text-sm text-muted">
                {site.address.postalCode}, {site.address.country}
              </small>
            </address>
          </header>
          <Timetable hours={site.hours} caption="Open" isCaptionHidden isCompact />
          <p>
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-11 items-center gap-2 text-sm"
            >
              <MapPin aria-hidden className="size-4" strokeWidth={1.5} />
              Directions to the showroom
            </a>
          </p>
        </article>
      </section>
    </section>
  );
}
