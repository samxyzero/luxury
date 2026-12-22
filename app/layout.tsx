// globals.css first: its @layer line has to name the cascade layers before any
// Astryx or theme stylesheet does, or Tailwind's preflight and the theme swap
// ranks (astryx docs styling-libraries/tailwind).
import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Karla, Playfair_Display } from "next/font/google";
import { Theme } from "@astryxdesign/core/theme";
import { atelierTheme } from "@/themes/atelier/atelier";
import { getSiteSettings } from "@/lib/content";

/**
 * Two faces, both self-hosted by next/font at build time so the first paint
 * makes no third-party request. Playfair Display for every head and
 * statement, Karla for everything a visitor reads.
 */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://luxuryenterprises.com.np";

export const viewport: Viewport = {
  themeColor: "#fbfcfe",
  colorScheme: "light",
};

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const title = `${site.businessName} | ${site.tagline}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${site.businessName}`,
    },
    description: site.metaDescription,
    keywords: [
      "furnishing store Pokhara",
      "hotel furnishing Nepal",
      "mattresses Pokhara",
      "curtains Nepal",
      "home furnishing Nepal",
      "hospitality furnishing",
      "Luxury Enterprises",
    ],
    authors: [{ name: site.businessName }],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: site.businessName,
      title,
      description: site.metaDescription,
      images: [{ url: site.hero.image, width: 1200, height: 630, alt: site.businessName }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.metaDescription,
      images: [site.hero.image],
    },
    // app/icon.svg, app/favicon.ico and app/apple-icon.png are picked up by
    // file convention; nothing to declare here.
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The Atelier Astryx theme is scoped to this attribute. Setting it on
      // <html> rather than relying on <Theme>'s own wrapper is what makes the
      // page's --color-accent, --color-error and --color-success resolve to
      // Atelier values at the root too, where Astryx's core stylesheet would
      // otherwise seed its own blue (see themes/atelier/atelierTheme.ts).
      data-astryx-theme="atelier"
      data-theme="light"
      className={`${playfair.variable} ${karla.variable}`}
    >
      <body>
        <Theme theme={atelierTheme} mode="light">
          {children}
        </Theme>
      </body>
    </html>
  );
}
