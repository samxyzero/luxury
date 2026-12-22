"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, MessageCircle } from "lucide-react";
import { HStack, Stack } from "@astryxdesign/core/Stack";
import { Drawer, DrawerHeader } from "@astryxdesign/core/Drawer";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";
import QuoteList from "@/components/site/QuoteList";
import Timetable from "@/components/site/Timetable";
import { PRIMARY_NAV } from "@/lib/navigation";
import type { SiteSettings } from "@/types/content";

export type SiteChrome = Pick<
  SiteSettings,
  "businessName" | "phone" | "phoneDisplay" | "whatsapp" | "email" | "address" | "hours"
>;

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * One slim frosted bar, held at the top of the screen: the house name on the
 * left, the rooms of the site in the middle, the quote list and one quote
 * button on the right. The phone lives in the menu, the footer and /contact.
 *
 * Below 64rem the links fold into a drawer from the left, with the quote
 * button, the phone and the hours.
 */
export default function Masthead({ site }: { site: SiteChrome }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Close the drawer when a link inside it changes the route. Adjusting state
  // during render (not in an effect) so the closed drawer is the next paint.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setIsMenuOpen(false);
  }

  return (
    <header className="masthead-glass sticky top-0 z-30">
      <a
        href="#main"
        className="visually-hidden focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <HStack align="center" gap={6} className="frame masthead-height justify-between">
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className="-ml-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-pill text-ink transition-colors duration-200 hover:bg-paper-2 lg:hidden"
          aria-label="Open the menu"
          aria-haspopup="dialog"
        >
          <Menu aria-hidden className="size-5" strokeWidth={1.5} />
        </button>

        <Link
          href="/"
          className="font-display text-xl font-normal tracking-display whitespace-nowrap text-ink no-underline sm:text-2xl"
          aria-label={`${site.businessName}, home`}
        >
          {site.businessName}
        </Link>

        <nav aria-label="Primary" className="hidden flex-1 lg:block">
          <ul className="flex items-center justify-center gap-8 text-sm text-ink-2 xl:gap-10">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className="quiet-link inline-flex min-h-11 items-center"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <HStack align="center" gap={6} className="-mr-3 text-sm lg:mr-0">
          <Stack className="hidden lg:flex">
            <QuoteList businessName={site.businessName} whatsapp={site.whatsapp} email={site.email} />
          </Stack>
          <Stack className="lg:hidden">
            <QuoteList businessName={site.businessName} whatsapp={site.whatsapp} email={site.email} isCompact />
          </Stack>
          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.businessName}, I'd like to get a quote.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid hidden min-h-11 sm:inline-flex"
          >
            <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
            Get a quote
          </a>
        </HStack>
      </HStack>

      <Drawer isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} label="Menu" side="start" width={360}>
        <Layout
          header={<DrawerHeader title={site.businessName} onOpenChange={setIsMenuOpen} hasDivider />}
          content={
            <LayoutContent padding={4}>
              <section className="flex flex-col gap-10">
                <nav aria-label="Primary">
                <ul className="ruled">
                  <li>
                    <Link
                      href="/"
                      aria-current={pathname === "/" ? "page" : undefined}
                      className="quiet-link block py-3 font-display text-2xl font-normal text-ink"
                    >
                      Home
                    </Link>
                  </li>
                  {PRIMARY_NAV.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                        className="quiet-link block py-3 font-display text-2xl font-normal text-ink"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                </nav>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.businessName}, I'd like to get a quote.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid w-full"
                >
                  <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
                  Get a quote on WhatsApp
                </a>
                <address className="flex flex-col gap-3 text-sm not-italic text-ink-2">
                  <a href={`tel:${site.phone}`} className="link num">
                    {site.phoneDisplay}
                  </a>
                  <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
                    {site.address.line1}, {site.address.city}
                  </a>
                </address>
                <Timetable hours={site.hours} isCompact />
              </section>
            </LayoutContent>
          }
        />
      </Drawer>
    </header>
  );
}
