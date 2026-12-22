"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import FilterPills from "@/components/site/FilterPills";
import type { GalleryItem } from "@/types/content";

/** The first print spans the row; the rest hang two to a row. */
const spanFor = (i: number) => (i === 0 ? "md:col-span-2" : "md:col-span-1");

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
      <section className="border-t border-accent pt-6">
        <FilterPills
          label="Kind of room"
          value={active}
          onChange={setActive}
          options={categories.map((category) => ({
            value: category,
            label: category === "All" ? "All projects" : category,
            count: category === "All" ? items.length : items.filter((item) => item.category === category).length,
          }))}
        />
      </section>

      <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {visible.map((item, i) => (
          <li key={item.id} className={`flex ${spanFor(i)}`}>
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
                  sizes={i === 0 ? "(min-width: 1440px) 1300px, 100vw" : "(min-width: 1440px) 650px, (min-width: 768px) 46vw, 100vw"}
                  quality={75}
                  priority={i < 2}
                  className={`photo w-full object-cover ${i === 0 ? "aspect-4/3 md:aspect-2/1" : "aspect-4/3"}`}
                />
              </button>
              <figcaption className="mt-4 flex flex-col gap-1">
                <strong className="font-display text-xl font-normal text-ink">{item.caption}</strong>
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
