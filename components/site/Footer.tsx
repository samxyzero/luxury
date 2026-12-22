import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import Timetable from "@/components/site/Timetable";
import { FOOTER_EXPLORE } from "@/lib/navigation";
import type { ProductCategory, SiteSettings } from "@/types/content";

interface FooterProps {
  site: SiteSettings;
  categories: ProductCategory[];
}

/**
 * The close of a letter: the house's line, a sign-off and the date it was
 * written, then the addresses a reader keeps (the rooms of the site, the
 * ranges, the street and the hours).
 */
export default function Footer({ site, categories }: FooterProps) {
  const today = new Date();
  const dated = today.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <footer className="mt-auto border-t border-ink bg-paper-2">
      <section className="frame grid gap-16 py-20 lg:grid-cols-12 lg:gap-8">
        <article className="flex flex-col gap-8 lg:col-span-4">
          <p className="statement max-w-md text-3xl">{site.tagline}</p>
          <p className="flex flex-col gap-1 text-ink-2">
            <small className="text-sm text-muted">With care, from {site.address.line1},</small>
            <strong className="font-display text-2xl font-light text-ink">{site.businessName}</strong>
            <time dateTime={today.toISOString().slice(0, 7)} className="text-sm text-muted">
              {site.address.city}, {dated}
            </time>
          </p>
          <p className="flex flex-wrap items-center gap-6 text-sm">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Message on WhatsApp
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.businessName} on Facebook`}
              className="inline-flex size-11 items-center justify-center rounded-pill text-ink-2 transition-colors duration-200 hover:bg-paper-3 hover:text-ink"
            >
              <FacebookIcon className="size-4" />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.businessName} on Instagram`}
              className="inline-flex size-11 items-center justify-center rounded-pill text-ink-2 transition-colors duration-200 hover:bg-paper-3 hover:text-ink"
            >
              <InstagramIcon className="size-4" />
            </a>
          </p>
        </article>

        <nav aria-labelledby="footer-explore" className="lg:col-span-2">
          <h2 id="footer-explore" className="font-body text-sm font-normal tracking-normal text-muted">
            Explore
          </h2>
          <ul className="mt-4 flex flex-col">
            {FOOTER_EXPLORE.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="quiet-link inline-flex min-h-11 items-center text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {categories.length > 0 && (
          <nav aria-labelledby="footer-categories" className="lg:col-span-2">
            <h2 id="footer-categories" className="font-body text-sm font-normal tracking-normal text-muted">
              Ranges
            </h2>
            <ul className="mt-4 flex flex-col">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category.name)}`}
                    className="quiet-link inline-flex min-h-11 items-center gap-2 text-ink"
                  >
                    {category.name}
                    <data value={category.count} className="num text-sm text-muted">
                      {category.count}
                    </data>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <section aria-labelledby="footer-visit" className="flex flex-col gap-6 lg:col-span-4">
          <h2 id="footer-visit" className="font-body text-sm font-normal tracking-normal text-muted">
            Visit and contact
          </h2>
          <address className="flex flex-col gap-2 text-sm not-italic text-ink-2">
            <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
              {site.address.line1}, {site.address.city} {site.address.postalCode}, {site.address.country}
            </a>
            <a href={`tel:${site.phone}`} className="link num">
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          </address>
          <Timetable hours={site.hours} isCompact />
        </section>
      </section>

      <p className="frame border-t border-rule py-6 text-sm text-muted">
        © {today.getFullYear()} {site.businessName}, {site.address.city}
      </p>
    </footer>
  );
}
