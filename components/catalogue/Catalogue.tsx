"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import ProductCard from "@/components/catalogue/ProductCard";
import { STORAGE_KEYS, isRangeSide, useStored, type RangeSide } from "@/lib/storage";
import type { Product } from "@/types/content";

type Audience = "all" | RangeSide;

/** `match` is tested against Product.idealFor, which may read "Homes & Hotels". */
const AUDIENCE: Record<Audience, { label: string; match: string }> = {
  all: { label: "Everything", match: "" },
  homes: { label: "For homes", match: "Homes" },
  hotels: { label: "For hotels and resorts", match: "Hotels" },
};

function isSideOrNull(value: unknown): value is RangeSide | null {
  return value === null || isRangeSide(value);
}

/** Keeps the address bar in step with the filters, so a filtered view can be shared. */
function writeParams(audience: Audience, category: string) {
  const params = new URLSearchParams(window.location.search);
  if (audience === "all") params.delete("for");
  else params.set("for", audience);
  if (category === "All") params.delete("category");
  else params.set("category", category);
  const query = params.toString();
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

/**
 * The catalogue's filters and grid. Filters are read client-side so /products
 * stays statically pre-rendered (reading searchParams in the page would make
 * it dynamic). The side the visitor furnishes for is remembered in this
 * browser, so a hotel buyer coming back lands on the hotel ranges; a link with
 * ?for= always wins over the memory.
 */
export default function Catalogue({ products }: { products: Product[] }) {
  const params = useSearchParams();
  return (
    <CatalogueView
      products={products}
      requestedCategory={params.get("category")}
      requestedAudience={params.get("for")}
    />
  );
}

interface CatalogueViewProps {
  products: Product[];
  requestedCategory?: string | null;
  requestedAudience?: string | null;
}

/**
 * The catalogue without the address bar. Rendered on its own as the Suspense
 * fallback, it puts every range in the static HTML (for search engines, for a
 * slow connection, for no script); once the address bar is readable the
 * filtered view takes over.
 */
export function CatalogueView({ products, requestedCategory, requestedAudience }: CatalogueViewProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const [remembered, setRemembered, isReady] = useStored<RangeSide | null>(STORAGE_KEYS.range, null, isSideOrNull);
  const [picked, setPicked] = useState<Audience | null>(() =>
    requestedAudience === "homes" || requestedAudience === "hotels" ? requestedAudience : null
  );
  const audience: Audience = picked ?? remembered ?? "all";
  const isFromMemory = picked === null && remembered !== null && isReady;

  const [active, setActive] = useState(() =>
    requestedCategory && categories.includes(requestedCategory) ? requestedCategory : "All"
  );

  const chooseAudience = (next: Audience) => {
    setPicked(next);
    setRemembered(next === "all" ? null : next);
    writeParams(next, active);
  };

  const chooseCategory = (next: string) => {
    setActive(next);
    writeParams(audience, next);
  };

  const clearAll = () => {
    setPicked("all");
    setRemembered(null);
    setActive("All");
    writeParams("all", "All");
  };

  const filtered = useMemo(
    () =>
      products
        // "Homes & Hotels" products belong to both ranges, so they survive
        // either audience filter rather than being excluded from both.
        .filter((p) => audience === "all" || p.idealFor.includes(AUDIENCE[audience].match))
        .filter((p) => active === "All" || p.category === active),
    [products, audience, active]
  );

  const countFor = (category: string) =>
    products.filter(
      (p) =>
        (audience === "all" || p.idealFor.includes(AUDIENCE[audience].match)) &&
        (category === "All" || p.category === category)
    ).length;

  return (
    <section aria-label="Catalogue" className="frame section-gap-b">
      <section className="flex flex-col gap-6 border-t border-accent pt-6 lg:flex-row lg:items-center lg:justify-between">
        <SegmentedControl
          size="lg"
          value={audience}
          onChange={(value) => chooseAudience(value as Audience)}
          label="Who the range is for"
        >
          {(Object.keys(AUDIENCE) as Audience[]).map((key) => (
            <SegmentedControlItem key={key} value={key} label={AUDIENCE[key].label} />
          ))}
        </SegmentedControl>

        <ul aria-label="Category" className="flex flex-wrap items-center gap-2 text-sm">
          {categories.map((category) => (
            <li key={category}>
              <button
                type="button"
                onClick={() => chooseCategory(category)}
                aria-pressed={active === category}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill border px-4 transition-colors duration-200 ${
                  active === category
                    ? "border-ink bg-ink text-paper"
                    : "border-rule text-ink-2 hover:border-ink hover:text-ink"
                }`}
              >
                {category === "All" ? "All categories" : category}
                <data value={countFor(category)} className={`num ${active === category ? "text-on-ink-2" : "text-muted"}`}>
                  {countFor(category)}
                </data>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <p aria-live="polite" className="mt-6 text-sm text-muted">
        {filtered.length} {filtered.length === 1 ? "range" : "ranges"}
        {audience !== "all" && ` ${AUDIENCE[audience].label.toLowerCase()}`}
        {active !== "All" && ` in ${active}`}
        {isFromMemory && (
          <>
            , as you chose last time.{" "}
            <button type="button" onClick={() => chooseAudience("all")} className="link cursor-pointer">
              Show everything
            </button>
          </>
        )}
      </p>

      {filtered.length === 0 ? (
        <section className="mt-16 flex max-w-xl flex-col items-start gap-4">
          <h2 className="text-3xl">Nothing matches that combination</h2>
          <p className="text-ink-2">
            Try a different category, or clear the filters to see all {products.length} ranges.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="btn"
          >
            Clear filters
          </button>
        </section>
      ) : (
        <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <li key={product.id} className="flex">
              <ProductCard product={product} audience={audience} isAboveFold={i < 3} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
