"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { Review } from "@/types/content";

interface ReviewsProps {
  reviews: Review[];
  mapsUrl: string;
}

/**
 * One review at a time, set large in the serif like a pull quote, with the
 * reviewer beneath and two quiet arrows to turn to the next. The average is
 * worked out from every stored review, never typed in. Nothing turns on its
 * own; the visitor turns it.
 */
export default function Reviews({ reviews, mapsUrl }: ReviewsProps) {
  const [index, setIndex] = useState(0);
  if (reviews.length === 0) return null;
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const review = reviews[index];
  const turn = (step: number) => setIndex((i) => (i + step + reviews.length) % reviews.length);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="frame section-gap">
      <header data-reveal="up" className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="reviews-title">Homes and hotels, both</h2>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2 text-sm">
          <Star aria-hidden className="size-4 fill-accent text-accent" />
          <data value={average.toFixed(1)} className="num">{average.toFixed(1)}</data> from{" "}
          <data value={reviews.length} className="num">{reviews.length}</data> Google reviews
        </a>
      </header>

      <figure data-reveal="up" className="step-1 mt-12 grid gap-10 border-t border-accent pt-10 sm:mt-16 lg:grid-cols-12 lg:gap-8 lg:pt-14">
        <strong aria-hidden className="font-display text-8xl leading-none font-normal text-accent lg:col-span-2">
          &ldquo;
        </strong>
        <blockquote key={review.id} className="swap-in lg:col-span-9">
          <p className="font-display text-3xl leading-snug font-normal text-ink sm:text-4xl xl:text-5xl">{review.quote}</p>
        </blockquote>
        <figcaption className="flex flex-wrap items-center justify-between gap-6 lg:col-span-10 lg:col-start-3">
          <p key={review.id} className="swap-in flex flex-col text-sm">
            <strong className="font-normal text-ink">{review.name}</strong>
            <small className="text-sm text-muted">
              {review.role}, on {review.source}
            </small>
          </p>
          {reviews.length > 1 && (
            <p className="flex items-center gap-4">
              <data value={index + 1} aria-live="polite" className="num text-sm text-muted">
                {index + 1} of {reviews.length}
              </data>
              <button type="button" onClick={() => turn(-1)} aria-label="Previous review" className="round-button disabled:cursor-not-allowed disabled:opacity-40">
                <ArrowLeft aria-hidden className="size-4" />
              </button>
              <button type="button" onClick={() => turn(1)} aria-label="Next review" className="round-button disabled:cursor-not-allowed disabled:opacity-40">
                <ArrowRight aria-hidden className="size-4" />
              </button>
            </p>
          )}
        </figcaption>
      </figure>
    </section>
  );
}
