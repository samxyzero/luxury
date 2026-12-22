"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import type { GalleryItem } from "@/types/content";

/** Wide, narrow, narrow, wide: no two prints side by side at one size. */
const SPAN = ["md:col-span-2", "md:col-span-1", "md:col-span-1", "md:col-span-2"] as const;

/**
 * The projects as hung prints on mats, filtered by kind of room, each opening
 * in a viewer (Astryx Dialog: focus held inside, Escape and the backdrop
 * close it, arrow keys walk the set).
 */
export default function Gallery({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );
  const [active, setActive] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = active === "All" ? items : items.filter((item) => item.category === active);
  const open = openIndex === null ? null : visible[openIndex];

  const step = (delta: number) =>
    setOpenIndex((index) => (index === null ? null : (index + delta + visible.length) % visible.length));

  return (
    <section aria-label="Projects" className="frame section-gap-b">
      <ul aria-label="Kind of room" className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink pt-4 text-sm">
        {categories.map((category) => (
          <li key={category}>
            <button
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`quiet-link inline-flex min-h-11 cursor-pointer items-center ${
                active === category ? "text-ink underline decoration-accent" : "text-ink-2"
              }`}
            >
              {category === "All" ? "All projects" : category}
            </button>
          </li>
        ))}
      </ul>

      <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
        {visible.map((item, i) => (
          <li key={item.id} className={`flex ${SPAN[i % SPAN.length]}`}>
            <figure className="flex w-full flex-col">
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="mat block h-full w-full cursor-zoom-in"
                aria-label={`Open ${item.caption}`}
              >
                <Image
                  src={item.image}
                  alt={item.caption}
                  width={1200}
                  height={800}
                  sizes={SPAN[i % SPAN.length] === "md:col-span-2" ? "(min-width: 768px) 62vw, 100vw" : "(min-width: 768px) 30vw, 100vw"}
                  quality={75}
                  priority={i < 2}
                  className={`photo w-full object-cover ${
                    SPAN[i % SPAN.length] === "md:col-span-2" ? "aspect-3/2" : "aspect-4/3 md:aspect-auto md:h-full"
                  }`}
                />
              </button>
              <figcaption className="mt-3 flex flex-col">
                <strong className="font-display text-lg font-normal text-ink">{item.caption}</strong>
                <small className="text-sm text-muted">{item.category}</small>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Dialog
        isOpen={open !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setOpenIndex(null);
        }}
        width="min(92vw, 72rem)"
        maxHeight="92dvh"
        padding={4}
      >
        {open && (
          <section
            className="flex flex-col gap-4"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}
          >
            <DialogHeader
              title={open.caption}
              subtitle={`${open.category}, ${openIndex! + 1} of ${visible.length}`}
              onOpenChange={() => setOpenIndex(null)}
            />
            <Image
              key={open.id}
              src={open.image}
              alt={open.caption}
              width={1600}
              height={1067}
              sizes="92vw"
              quality={75}
              className="photo viewer-image mx-auto h-auto w-auto max-w-full object-contain"
            />
            {visible.length > 1 && (
              <nav aria-label="Projects" className="flex items-center justify-between gap-4 text-sm">
                <button type="button" onClick={() => step(-1)} className="btn">
                  <ChevronLeft aria-hidden className="size-4" strokeWidth={1.5} />
                  Previous
                </button>
                <button type="button" onClick={() => step(1)} className="btn">
                  Next
                  <ChevronRight aria-hidden className="size-4" strokeWidth={1.5} />
                </button>
              </nav>
            )}
          </section>
        )}
      </Dialog>
    </section>
  );
}
