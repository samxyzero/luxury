import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import Timetable from "@/components/site/Timetable";
import { FOOTER_EXPLORE } from "@/lib/navigation";
import type { ProductCategory, SiteSettings } from "@/types/content";

interface FooterProps {
  site: SiteSettings;
  categories: ProductCategory[];
}

const SOCIAL_LINK =
  "inline-flex size-11 items-center justify-center rounded-pill text-on-ink-2 transition-colors duration-200 hover:bg-on-ink-rule hover:text-paper";

/**
 * The page signs off on an umber ground: the house's line and the ways to
 * reach it, the rooms of the site, then the name itself set across the full
 * width like a signature at the foot of a letter, dated.
 */
export default function Footer({ site, categories }: FooterProps) {
  const today = new Date();
  const dated = today.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <footer className="on-footer mt-auto">
      <section className="frame grid gap-16 pt-24 pb-20 lg:grid-cols-12 lg:gap-8">
        <article className="flex flex-col gap-8 lg:col-span-4">
          <p className="max-w-md font-display text-3xl leading-tight font-light text-paper">{site.tagline}</p>
          <p className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-on-ink"
            >
              Message on WhatsApp
            </a>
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
        </article>

        <nav aria-labelledby="footer-explore" className="lg:col-span-2 lg:col-start-5">
          <h2 id="footer-explore" className="font-body text-sm font-normal tracking-normal text-on-ink-2">
            Explore
          </h2>
          <ul className="mt-4 flex flex-col">
            {FOOTER_EXPLORE.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="quiet-link-on-ink inline-flex min-h-11 items-center">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {categories.length > 0 && (
          <nav aria-labelledby="footer-categories" className="lg:col-span-2">
            <h2 id="footer-categories" className="font-body text-sm font-normal tracking-normal text-on-ink-2">
              Ranges
            </h2>
            <ul className="mt-4 flex flex-col">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category.name)}`}
                    className="quiet-link-on-ink inline-flex min-h-11 items-baseline gap-2 py-2"
                  >
                    {category.name}
                    <data value={category.count} className="num text-sm text-on-ink-2">
                      {category.count}
                    </data>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <section aria-labelledby="footer-visit" className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9">
          <h2 id="footer-visit" className="font-body text-sm font-normal tracking-normal text-on-ink-2">
            Visit and contact
          </h2>
          <address className="flex flex-col gap-3 text-sm not-italic">
            <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-on-ink">
              {site.address.line1}, {site.address.city} {site.address.postalCode}
            </a>
            <a href={`tel:${site.phone}`} className="link-on-ink num">
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="link-on-ink">
              {site.email}
            </a>
          </address>
          <Timetable hours={site.hours} isCompact isOnInk />
        </section>
      </section>

      <section aria-label="Signed" className="frame wordmark-frame border-t border-on-ink-rule pt-12 pb-28">
        <p className="text-sm text-on-ink-2">With care, from {site.address.line1},</p>
        <strong className="wordmark-giant mt-4 text-paper">{site.businessName}</strong>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-on-ink-2">
          <time dateTime={today.toISOString().slice(0, 7)}>
            {site.address.city}, {dated}
          </time>
          <small className="text-sm text-on-ink-2">
            © {today.getFullYear()} {site.businessName}. Furnishing homes and hotels across{" "}
            {site.address.city}, {site.address.country}.
          </small>
        </p>
      </section>
    </footer>
  );
}
