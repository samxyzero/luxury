"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MapPin, Menu, Phone } from "lucide-react";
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
 * A masthead: the house name set large and centred over a rule, the rooms of
 * the site beneath it, and the two things a visitor reaches for on the way in
 * (the street and the phone) above it. Not fixed: it is the top of the page,
 * the way a catalogue's title is the top of its cover.
 *
 * Below 64rem the links fold into a drawer from the left.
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
    <header className="relative z-10">
      <a
        href="#main"
        className="visually-hidden focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <ul className="frame hidden items-center justify-between gap-6 pt-4 text-sm text-muted lg:flex">
        <li>
          <a
            href={site.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="quiet-link inline-flex min-h-11 items-center gap-2"
          >
            <MapPin aria-hidden className="size-4" strokeWidth={1.5} />
            {site.address.line1}, {site.address.city}
          </a>
        </li>
        <li className="flex items-center gap-8">
          <a href={`tel:${site.phone}`} className="quiet-link inline-flex min-h-11 items-center gap-2">
            <Phone aria-hidden className="size-4" strokeWidth={1.5} />
            <data value={site.phone} className="num">{site.phoneDisplay}</data>
          </a>
          <QuoteList businessName={site.businessName} whatsapp={site.whatsapp} email={site.email} />
        </li>
      </ul>

      <HStack
        align="center"
        gap={4}
        className="frame justify-between py-4 lg:justify-center lg:pt-2 lg:pb-6"
      >
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill text-ink transition-colors duration-200 hover:bg-paper-2 lg:hidden"
          aria-label="Open the menu"
          aria-haspopup="dialog"
        >
          <Menu aria-hidden className="size-5" strokeWidth={1.5} />
        </button>

        <Link
          href="/"
          className="font-display text-xl font-light tracking-display whitespace-nowrap text-ink no-underline sm:text-3xl lg:text-5xl"
          aria-label={`${site.businessName}, home`}
        >
          {site.businessName}
        </Link>

        <Stack className="lg:hidden">
          <QuoteList businessName={site.businessName} whatsapp={site.whatsapp} email={site.email} isCompact />
        </Stack>
      </HStack>

      <nav aria-label="Primary" className="frame hidden lg:block">
        <ul className="flex items-center justify-center gap-10 border-y border-ink py-3 text-sm text-ink-2">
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
      <hr className="frame border-0 border-t border-ink lg:hidden" />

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
                      className="quiet-link block py-3 font-display text-2xl font-light text-ink"
                    >
                      Home
                    </Link>
                  </li>
                  {PRIMARY_NAV.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                        className="quiet-link block py-3 font-display text-2xl font-light text-ink"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                </nav>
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
