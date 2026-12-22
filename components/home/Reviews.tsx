import type { Review } from "@/types/content";

interface ReviewsProps {
  reviews: Review[];
  mapsUrl: string;
}

/**
 * Three reviews from Google, each pressed on a cotton card: the words, then
 * who said them. The average is worked out from every stored review, never
 * typed in.
 */
export default function Reviews({ reviews, mapsUrl }: ReviewsProps) {
  if (reviews.length === 0) return null;
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="frame section-gap">
      <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="reviews-title" className="lg:col-span-7">
          Homes and hotels, both
        </h2>
        <p className="text-ink-2 lg:col-span-4 lg:col-start-9 lg:text-right">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
            Rated <data value={average.toFixed(1)} className="num">{average.toFixed(1)}</data> of 5 in{" "}
            <data value={reviews.length} className="num">{reviews.length}</data> Google reviews
          </a>
        </p>
      </header>

      <ul className="mt-16 grid gap-8 md:grid-cols-3">
        {reviews.slice(0, 3).map((review) => (
          <li key={review.id} className="stock flex">
            <figure className="flex flex-col gap-8 p-10">
              <blockquote className="font-display text-xl leading-snug font-light text-ink">
                <p>{review.quote}</p>
              </blockquote>
              <figcaption className="mt-auto flex flex-col text-sm">
                <strong className="font-normal text-ink">{review.name}</strong>
                <small className="text-sm text-muted">
                  {review.role}, on {review.source}
                </small>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
