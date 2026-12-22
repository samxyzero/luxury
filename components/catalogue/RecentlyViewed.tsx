"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { EMPTY_LIST, STORAGE_KEYS, isSavedRangeList, useStored, type SavedRange } from "@/lib/storage";

const KEEP = 8;

/**
 * Remembers the ranges this browser has opened (the newest first, eight at
 * most) and shows the others on each product page, so comparing three
 * mattresses is a click rather than a search. Nothing leaves the device.
 */
export default function RecentlyViewed({ current }: { current: SavedRange }) {
  const [recent, setRecent, isReady] = useStored(STORAGE_KEYS.recent, EMPTY_LIST, isSavedRangeList);

  useEffect(() => {
    setRecent((list) => [current, ...list.filter((item) => item.slug !== current.slug)].slice(0, KEEP));
    // Record once per product; `current` is rebuilt every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current.slug]);

  const others = recent.filter((item) => item.slug !== current.slug).slice(0, 4);
  if (!isReady || others.length === 0) return null;

  return (
    <section aria-labelledby="recent-title" className="frame section-gap-s">
      <header className="flex flex-wrap items-end justify-between gap-4 border-t border-ink pt-6">
        <h2 id="recent-title" className="text-3xl">
          You looked at these too
        </h2>
        <button
          type="button"
          onClick={() => setRecent([current])}
          className="quiet-link min-h-11 cursor-pointer text-sm text-muted"
        >
          Forget this list
        </button>
      </header>
      <ul className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
        {others.map((item) => (
          <li key={item.slug}>
            <Link href={`/products/${item.slug}`} className="group flex flex-col gap-3">
              <Image
                src={item.image}
                alt=""
                width={384}
                height={288}
                sizes="(min-width: 768px) 22vw, 45vw"
                quality={60}
                className="photo aspect-4/3 w-full object-cover"
              />
              <strong className="font-display text-lg font-normal text-ink group-hover:underline">
                {item.name}
              </strong>
              <small className="-mt-2 text-sm text-muted">{item.category}</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
