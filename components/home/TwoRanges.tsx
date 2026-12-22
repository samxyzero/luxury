import Link from "next/link";
import FloorFigure from "@/components/home/FloorFigure";

const SIDES = [
  {
    key: "homes",
    label: "For homes",
    title: "Furnishing you'll live with",
    body: "Printed cottons, textured linens, wool underfoot and drapery cut to your windows. Colour and pattern you actually choose, not a fixed trade specification.",
    points: ["Colourful and printed cotton", "Wool and soft-pile carpets", "Decorative poles and tie-backs"],
    href: "/products?for=homes",
    cta: "Furnish my home",
  },
  {
    key: "hotels",
    label: "For hotels, resorts and apartments",
    title: "Specified once, repeatable for years",
    body: "Plain white cotton and linen, blackout that genuinely blacks out, commercial-rated carpet, and stock held so a replacement in year three still matches year one.",
    points: ["Plain white, bleach-tolerant linen", "Three-pass blackout drapery", "Phased floor-by-floor fitting"],
    href: "/products?for=hotels",
    cta: "Specify a property",
  },
] as const;

/**
 * The fork in the business: the same shop, two different cloths. Set as two
 * columns of wall text on paper, with Hairline's floors drawn on the hotel
 * side, where fitting a floor at a time is the promise.
 */
export default function TwoRanges() {
  return (
    <section aria-labelledby="two-ranges-title" className="border-y border-rule bg-paper-2">
      <section className="frame section-gap">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="two-ranges-title" className="lg:col-span-7">
            Which one are you furnishing?
          </h2>
          <p className="text-ink-2 lg:col-span-4 lg:col-start-9">
            We stock both, but they are not the same cloth. Pick a side and the catalogue changes
            with you.
          </p>
        </header>

        <ul className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-8">
          {SIDES.map((side) => (
            <li key={side.key} className="flex flex-col gap-6 border-t border-ink pt-8">
              <p className="text-sm text-muted">{side.label}</p>
              <h3 className="text-3xl">{side.title}</h3>
              <p className="max-w-prose text-ink-2">{side.body}</p>
              <section className={side.key === "hotels" ? "grid items-center gap-6 sm:grid-cols-5" : ""}>
                <ul className={`ruled max-w-md text-ink ${side.key === "hotels" ? "sm:col-span-3" : ""}`}>
                  {side.points.map((point) => (
                    <li key={point} className="py-3">
                      {point}
                    </li>
                  ))}
                </ul>
                {side.key === "hotels" && (
                  <figure className="max-w-56 sm:col-span-2">
                    <FloorFigure />
                    <figcaption className="text-xs text-muted">
                      Point at a floor: we fit one at a time while the rest of the hotel stays open.
                    </figcaption>
                  </figure>
                )}
              </section>
              <p className="pt-2">
                <Link href={side.href} className="btn">
                  {side.cta}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
