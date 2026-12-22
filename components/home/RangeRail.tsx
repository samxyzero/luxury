"use client";

import Image from "next/image";
import Link from "next/link";
import { Stack } from "@astryxdesign/core/Stack";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import PinButton from "@/components/site/PinButton";

export interface RailRange {
  slug: string;
  name: string;
  category: string;
  idealFor: string;
  summary: string;
  image: string;
}

interface RangeRailProps {
  ranges: RailRange[];
  total: number;
}

/**
 * The ranges as a showroom index: the names set large in the serif and
 * numbered down a ruled column, the chosen range's photograph beside them.
 * Pointing at a name shows it; a tap or the arrow keys choose it. With
 * scripting off the first range shows.
 */
export default function RangeRail({ ranges, total }: RangeRailProps) {
  const [chosen, setChosen] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = ranges.length - 1;
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const back = event.key === "ArrowUp" || event.key === "ArrowLeft";
    const next =
      forward ? (index === last ? 0 : index + 1)
      : back ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setChosen(next);
    tabRefs.current[next]?.focus();
  };

  // A mouse pointing at a name previews it; touch waits for the tap.
  const onPointerEnter = (event: PointerEvent<HTMLButtonElement>, index: number) => {
    if (event.pointerType === "mouse") setChosen(index);
  };

  if (ranges.length === 0) return null;
  const range = ranges[chosen];

  return (
    <section id="ranges" aria-labelledby="ranges-title" className="frame section-gap">
      <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="ranges-title" className="lg:col-span-7">
          What we are known for
        </h2>
        <p className="text-ink-2 lg:col-span-4 lg:col-start-9">
          Choose a range to see it, then add it to your quote list or open it for sizes and
          options.
        </p>
      </header>

      <section className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <section aria-label="Featured ranges" className="lg:col-span-5 lg:row-start-1">
          <ol role="tablist" aria-orientation="vertical" aria-label="Ranges" className="ruled border-b border-rule">
            {ranges.map((item, i) => (
              <li key={item.slug} role="presentation">
                <button
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={i === chosen}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={i === chosen ? 0 : -1}
                  onClick={() => setChosen(i)}
                  onPointerEnter={(event) => onPointerEnter(event, i)}
                  onKeyDown={(event) => onKeyDown(event, i)}
                  className="index-row"
                >
                  <data value={i + 1} className="index-number num text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </data>
                  <strong className="index-name font-display text-3xl font-light sm:text-4xl">
                    {item.name}
                  </strong>
                  <small className="hidden text-sm sm:block">{item.category}</small>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <figure
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${chosen}`}
          className="order-first flex flex-col gap-6 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"
        >
          <Stack className="mat">
            <Stack className="relative aspect-4/3 overflow-hidden">
              {ranges.map((item, i) => (
                <Image
                  key={item.slug}
                  src={item.image}
                  alt={i === chosen ? item.name : ""}
                  aria-hidden={i !== chosen}
                  fill
                  sizes="(min-width: 1440px) 800px, (min-width: 1024px) 56vw, 100vw"
                  quality={75}
                  className={`photo object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                    i === chosen ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </Stack>
          </Stack>
          <figcaption className="grid gap-5 sm:grid-cols-12 sm:items-start sm:gap-8">
            <p className="flex flex-col gap-2 sm:col-span-6">
              <small className="text-sm text-muted">
                {range.category}, for {range.idealFor.toLowerCase().replace(/ & /g, " and ")}
              </small>
              <strong className="font-normal text-ink-2">{range.summary}</strong>
            </p>
            <p className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-6 sm:justify-end">
              <PinButton
                range={{ slug: range.slug, name: range.name, category: range.category, image: range.image }}
              />
              <Link href={`/products/${range.slug}`} className="link inline-flex min-h-11 items-center text-sm">
                Open {range.name}
              </Link>
            </p>
          </figcaption>
        </figure>

        <p className="text-sm lg:col-span-5 lg:row-start-2 lg:self-end">
          <Link href="/products" className="link">
            All {total} ranges in the catalogue
          </Link>
        </p>
      </section>
    </section>
  );
}
