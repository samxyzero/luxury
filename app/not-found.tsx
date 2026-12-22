import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/**
 * A missing page, or a range that has left the catalogue: the house name, one
 * line saying so, and the two places most people meant to go.
 */
export default function NotFound() {
  return (
    <main id="main" className="frame flex flex-1 flex-col justify-center gap-10 py-24">
      <Link href="/" className="font-display text-2xl font-normal text-ink no-underline">
        Luxury Enterprises
      </Link>
      <hgroup className="flex flex-col gap-6 border-t border-ink pt-10">
        <h1 className="text-display-s">This page is not on the rail</h1>
        <p className="lead text-ink-2">
          The link may be old, or the range may have left the catalogue. Every range we stock today
          is in the catalogue, with sizes and a way to ask for a quote.
        </p>
      </hgroup>
      <p className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link href="/products" className="btn">
          Open the catalogue
        </Link>
        <Link href="/" className="link text-sm">
          Back to the home page
        </Link>
      </p>
    </main>
  );
}
