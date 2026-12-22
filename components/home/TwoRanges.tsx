import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface TwoRangesProps {
  homesImage?: string;
  hotelsImage?: string;
}

const SIDES = [
  {
    key: "homes",
    label: "For homes",
    title: "Furnishing you'll live with",
    line: "Printed cotton, wool underfoot, drapery cut to your windows.",
    href: "/products?for=homes",
  },
  {
    key: "hotels",
    label: "For hotels and resorts",
    title: "Specified once, repeatable for years",
    line: "White linen, true blackout, fitted a floor at a time.",
    href: "/products?for=hotels",
  },
] as const;

/**
 * The fork in the business as two doors: a furnished home and a hotel room,
 * each a full photograph you walk through into its own catalogue. The
 * pictures open like curtains as they arrive and lean in when pointed at.
 */
export default function TwoRanges({ homesImage, hotelsImage }: TwoRangesProps) {
  const images = { homes: homesImage, hotels: hotelsImage };

  return (
    <section aria-labelledby="two-ranges-title" className="frame section-gap">
      <h2 id="two-ranges-title" data-reveal="up" className="max-w-3xl">
        Which one are you furnishing?
      </h2>

      <ul className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-2 lg:gap-6">
        {SIDES.map((side, i) => {
          const image = images[side.key];
          return (
            <li key={side.key} data-reveal="curtain" className={i === 1 ? "step-2" : undefined}>
              <Link
                href={side.href}
                className="lean scrim group on-ink relative isolate flex aspect-4/5 flex-col justify-end gap-3 p-7 no-underline sm:aspect-4/3 sm:p-10 lg:aspect-square"
              >
                {image && (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    quality={70}
                    className="photo -z-10 object-cover"
                  />
                )}
                <small className="flex items-center gap-3 text-sm text-on-ink-2"><hr aria-hidden className="w-8 border-brass" />{side.label}</small>
                <strong className="max-w-md font-display text-3xl leading-tight font-normal text-paper sm:text-4xl">
                  {side.title}
                </strong>
                <p className="flex items-end justify-between gap-6 pt-2">
                  <small className="max-w-xs text-sm text-on-ink-2">{side.line}</small>
                  <ArrowUpRight
                    aria-hidden
                    className="size-11 shrink-0 rounded-full border border-brass/60 p-3 text-paper transition-[transform,background-color,color] duration-300 group-hover:rotate-45 group-hover:bg-brass group-hover:text-band motion-reduce:transition-none"
                  />
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
