import { MapPin, MessageCircle, Phone } from "lucide-react";
import Timetable from "@/components/site/Timetable";
import type { SiteSettings } from "@/types/content";

/**
 * Where the page ends, because it is what the visitor came for: the street,
 * the days the door is open, and the three ways to start a conversation.
 */
export default function Visit({ site }: { site: SiteSettings }) {
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi ${site.businessName}, I'd like to talk about furnishing a space.`
  )}`;

  return (
    <section aria-labelledby="visit-title" className="frame section-gap">
      <section className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="flex flex-col gap-6 lg:col-span-6">
          <h2 id="visit-title">Tell us about your space</h2>
          <p className="lead text-ink-2">
            One room or an entire property: send a message and we&apos;ll come back with fabric options,
            timelines and a clear quote. No obligation.
          </p>
          <address className="flex flex-col gap-1 not-italic">
            <strong className="font-display text-2xl font-light text-ink">
              {site.address.line1}, {site.address.city}
            </strong>
            <small className="text-sm text-muted">
              {site.address.postalCode}, {site.address.country}
            </small>
          </address>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn">
                <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
                Get a Quote
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone}`} className="link inline-flex items-center gap-2 text-sm">
                <Phone aria-hidden className="size-4" strokeWidth={1.5} />
                <data value={site.phone} className="num">{site.phoneDisplay}</data>
              </a>
            </li>
            <li>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-2 text-sm"
              >
                <MapPin aria-hidden className="size-4" strokeWidth={1.5} />
                Directions
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link text-sm">
                Email Us
              </a>
            </li>
          </ul>
        </header>

        <section className="lg:col-span-5 lg:col-start-8">
          <Timetable hours={site.hours} caption="The showroom is open" />
        </section>
      </section>
    </section>
  );
}
