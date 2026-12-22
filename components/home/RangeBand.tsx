import Image from "next/image";
import Link from "next/link";

interface BandRange {
  slug: string;
  name: string;
  image: string;
}

/**
 * Every range at poster scale, in two rows that slide past each other as the
 * band crosses the screen, set solid in ink, each name followed by a small
 * round swatch of its photograph. Each name opens its range.
 */
export default function RangeBand({ ranges }: { ranges: BandRange[] }) {
  if (ranges.length === 0) return null;
  const half = Math.ceil(ranges.length / 2);
  const rows = [
    ranges.slice(0, half),
    ranges
      .slice(half)
      .concat(ranges.slice(0, Math.max(0, half - (ranges.length - half)))),
  ];

  return (
    <section
      aria-label="Every range we stock"
      className="overflow-clip border-y border-rule py-16 sm:py-24"
    >
      {rows.map((row, r) => (
        <ul
          key={r}
          className={`flex w-max items-center gap-8 sm:gap-12 ${r === 0 ? "drift-left" : "drift-right mt-6 sm:mt-10"}`}
        >
          {[...row, ...row].map((item, i) => (
            <li
              key={`${item.slug}-${i}`}
              aria-hidden={i >= row.length || undefined}
              className="flex items-center gap-8 sm:gap-12"
            >
              <Link
                href={`/products/${item.slug}`}
                tabIndex={i >= row.length ? -1 : undefined}
                className="font-display text-5xl leading-tight font-normal whitespace-nowrap text-ink no-underline transition-colors duration-200 hover:text-accent sm:text-7xl"
              >
                {item.name}
              </Link>
              <Image
                src={item.image}
                alt=""
                width={96}
                height={96}
                sizes="96px"
                quality={60}
                className="photo size-14 rounded-full object-cover sm:size-20"
              />
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
