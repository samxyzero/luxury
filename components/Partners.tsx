import type { Partner } from "@/types/content";

/** The brands the shop works with, named in a line of text rather than a logo wall. */
export default function Partners({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;

  return (
    <section aria-labelledby="partners-title" className="frame section-gap-b">
      <h2 id="partners-title" className="font-body text-sm font-normal tracking-normal text-muted">
        Brands we work with
      </h2>
      <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-3 border-t border-accent pt-6 font-display text-2xl font-normal text-ink">
        {partners.map((partner) => (
          <li key={partner.id}>{partner.name}</li>
        ))}
      </ul>
    </section>
  );
}
