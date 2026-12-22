"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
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

const STAINS = ["stain-3", "stain-1", "stain-2", "stain-4"] as const;

/**
 * The signature: the ranges as cloth sample strips hung from a curtain rail.
 * Each strip is a tab; the chosen one is let down on its thread and its
 * picture and wall label hang beside it. The strips unfurl once, the first
 * time the rail comes into view. With scripting off the first range shows.
 */
export default function RangeRail({ ranges, total }: RangeRailProps) {
  const [chosen, setChosen] = useState(0);
  const railRef = useRef<HTMLUListElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    rail.setAttribute("data-armed", "");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          rail.setAttribute("data-seen", "");
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = ranges.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setChosen(next);
    tabRefs.current[next]?.focus();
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
          Each strip is a range in the showroom. Choose one to see the cloth, then add it to your
          quote list or open the range.
        </p>
      </header>

      <section className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <section className="lg:col-span-5">
          <ul
            ref={railRef}
            data-rail
            role="tablist"
            aria-label="Ranges"
            className="flex gap-3 overflow-x-auto rounded-pill border-t-4 border-ink-2 pb-16"
          >
            {ranges.map((item, i) => (
              <li key={item.slug} role="presentation" className="shrink-0">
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
                  onKeyDown={(event) => onKeyDown(event, i)}
                  className={`strip thread ${STAINS[i % STAINS.length]}`}
                >
                  <small className="vertical-label text-xs text-ink">{item.name}</small>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            <Link href="/products" className="link">
              All {total} ranges in the catalogue
            </Link>
          </p>
        </section>

        <article
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${chosen}`}
          className="grid gap-8 sm:grid-cols-2 lg:col-span-7"
        >
          <figure className="mat">
            <Image
              key={range.slug}
              src={range.image}
              alt={range.name}
              width={640}
              height={800}
              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
              quality={75}
              className="photo aspect-4/5 w-full object-cover"
            />
          </figure>
          <section className="flex flex-col gap-5 sm:pt-6">
            <h3 className="text-3xl">{range.name}</h3>
            <p className="text-sm text-muted">
              {range.category}, for {range.idealFor.toLowerCase()}
            </p>
            <p className="text-ink-2">{range.summary}</p>
            <p className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
              <PinButton
                range={{ slug: range.slug, name: range.name, category: range.category, image: range.image }}
              />
              <Link href={`/products/${range.slug}`} className="link text-sm">
                Open {range.name}
              </Link>
            </p>
          </section>
        </article>
      </section>
    </section>
  );
}
