import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import Timetable from "@/components/site/Timetable";
import { FOOTER_EXPLORE } from "@/lib/navigation";
import type { ProductCategory, SiteSettings } from "@/types/content";

interface FooterProps {
  site: SiteSettings;
  categories: ProductCategory[];
}

const SOCIAL_LINK =
  "inline-flex size-11 items-center justify-center rounded-pill border border-on-ink-rule text-on-ink-2 transition-colors duration-200 hover:bg-paper hover:text-ink";

const COLUMN_HEAD =
  "font-body text-sm font-normal tracking-normal text-on-ink-2";

/**
 * The page signs off on graphite in four bands: one question with the two
 * ways to answer it; four even columns (the pages, the ranges, how to reach
 * the showroom and its social pages, when it is open); the name set across the full width like a
 * signature; and a quiet bottom line with the year. The bottom right is left
 * clear for the floating WhatsApp button.
 */
export default function Footer({ site, categories }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="on-footer mt-auto">
      <section className="frame flex flex-col gap-10 pt-20 pb-16 lg:flex-row lg:items-end lg:justify-between lg:pt-24">
        <hgroup className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-display text-4xl leading-tight font-light text-paper sm:text-5xl">
            Furnishing a home or a hotel?
          </h2>
          <p className="text-on-ink-2">
            Tell us about the space and we&rsquo;ll come and measure.
          </p>
        </hgroup>
        <p className="flex flex-wrap items-center gap-4">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            <MessageCircle aria-hidden className="size-4" />
            Message on WhatsApp
          </a>
          <a href={`tel:${site.phone}`} className="btn btn-on-ink">
            <Phone aria-hidden className="size-4" />
            <data className="num">{site.phoneDisplay}</data>
          </a>
        </p>
      </section>

      <section className="frame grid grid-cols-2 gap-x-6 gap-y-12 border-t border-on-ink-rule pt-14 pb-16 lg:grid-cols-12 lg:gap-8">
        <nav aria-labelledby="footer-explore" className="lg:col-span-2">
          <h2 id="footer-explore" className={COLUMN_HEAD}>
            Explore
          </h2>
          <ul className="mt-4 flex flex-col">
            {FOOTER_EXPLORE.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="quiet-link-on-ink inline-flex min-h-11 items-center"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {categories.length > 0 && (
          <nav aria-labelledby="footer-categories" className="lg:col-span-3">
            <h2 id="footer-categories" className={COLUMN_HEAD}>
              Ranges
            </h2>
            <ul className="mt-4 flex flex-col">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category.name)}`}
                    className="quiet-link-on-ink inline-block py-2.5 lg:whitespace-nowrap"
                  >
                    {category.name}
                    <data
                      value={category.count}
                      className="num ml-2 text-sm text-on-ink-2"
                    >
                      {category.count}
                    </data>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="quiet-link-on-ink inline-flex min-h-11 items-center gap-1 text-on-ink-2"
                >
                  The full catalogue
                  <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </li>
            </ul>
          </nav>
        )}

        <section aria-labelledby="footer-visit" className="col-span-2 sm:col-span-1 lg:col-span-3">
          <h2 id="footer-visit" className={COLUMN_HEAD}>
            Showroom
          </h2>
          <address className="mt-6 flex flex-col gap-4 not-italic">
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-on-ink"
            >
              {site.address.line1}, {site.address.city}{" "}
              {site.address.postalCode}
            </a>
            <a href={`tel:${site.phone}`} className="link-on-ink num">
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="link-on-ink break-all">
              {site.email}
            </a>
          </address>
          <p className="mt-6 flex items-center gap-3">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.businessName} on Facebook`}
              className={SOCIAL_LINK}
            >
              <FacebookIcon className="size-4" />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.businessName} on Instagram`}
              className={SOCIAL_LINK}
            >
              <InstagramIcon className="size-4" />
            </a>
          </p>
        </section>

        <section
          aria-labelledby="footer-hours"
          className="col-span-2 flex flex-col gap-4 sm:col-span-1 lg:col-span-4"
        >
          <h2 id="footer-hours" className={COLUMN_HEAD}>
            Opening hours
          </h2>
          <Timetable
            hours={site.hours}
            caption="Opening hours"
            isCaptionHidden
            isCompact
            isOnInk
          />
        </section>
      </section>

      <section
        aria-label="Signed"
        className="frame wordmark-frame border-t border-on-ink-rule pt-12"
      >
        <strong className="wordmark-giant text-paper">
          {site.businessName}
        </strong>
      </section>

      <section className="frame pt-10 pb-28">
        <small className="text-sm text-on-ink-2">
          © {year} {site.businessName}, {site.address.city},{" "}
          {site.address.country}
        </small>
      </section>
    </footer>
  );
}
