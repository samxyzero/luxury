import Image from "next/image";
import Link from "next/link";
import type { GalleryItem } from "@/types/content";

/**
 * What is on now: the latest finished room as the lead picture, a print on a
 * thin cotton mat with its wall label beneath, and the two before it smaller
 * beside it, never at the same size.
 */
export default function RecentWork({ items }: { items: GalleryItem[] }) {
  if (items.length === 0) return null;
  const [lead, ...rest] = items;

  return (
    <section aria-labelledby="recent-work-title" className="frame section-gap">
      <header data-reveal="up" className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="recent-work-title" className="lg:col-span-7">
          Rooms we have finished
        </h2>
        <p className="lg:col-span-4 lg:col-start-9 lg:text-right">
          <Link href="/projects" className="link">
            All projects
          </Link>
        </p>
      </header>

      <section className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <figure data-reveal="curtain" className="lg:col-span-8">
          <Link href="/projects" className="mat lean block" aria-label={`${lead.caption}, see all projects`}>
            <Image
              src={lead.image}
              alt={lead.caption}
              width={1280}
              height={853}
              sizes="(min-width: 1440px) 900px, (min-width: 1024px) 62vw, 100vw"
              quality={75}
              className="photo aspect-3/2 w-full object-cover"
            />
          </Link>
          <figcaption className="mt-4 flex flex-col gap-1">
            <strong className="font-display text-xl font-normal text-ink">{lead.caption}</strong>
            <small className="text-sm text-muted">{lead.category}</small>
          </figcaption>
        </figure>

        {rest.length > 0 && (
          <ul className="grid grid-cols-2 gap-8 lg:col-span-4 lg:grid-cols-1">
            {rest.slice(0, 2).map((item) => (
              <li key={item.id}>
                <figure data-reveal="curtain" className="step-2">
                  <Link href="/projects" className="mat lean block" aria-label={`${item.caption}, see all projects`}>
                    <Image
                      src={item.image}
                      alt={item.caption}
                      width={640}
                      height={480}
                      sizes="(min-width: 1024px) 28vw, 50vw"
                      quality={60}
                      className="photo aspect-4/3 w-full object-cover"
                    />
                  </Link>
                  <figcaption className="mt-3 flex flex-col">
                    <strong className="font-display text-lg font-normal text-ink">{item.caption}</strong>
                    <small className="text-sm text-muted">{item.category}</small>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
