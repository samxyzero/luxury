import Image from "next/image";
import type { SiteSettings } from "@/types/content";

const REASONS = [
  {
    title: "Premium quality, always",
    description: "Every product is chosen for durability, comfort and lasting finish.",
  },
  {
    title: "Trusted by hotels and homes",
    description: "From family bedrooms to resort suites, our work speaks for itself.",
  },
  {
    title: "Elegant, curated range",
    description: "Refined fabrics and finishes selected for a genuinely premium feel.",
  },
  {
    title: "On time, every time",
    description: "Dependable delivery and installation timelines you can plan around.",
  },
  {
    title: "Years of expertise",
    description: "Deep experience furnishing homes, hotels and commercial projects.",
  },
  {
    title: "End-to-end service",
    description: "Consultation, delivery and installation handled by one dedicated team.",
  },
];

interface AboutProps {
  about: SiteSettings["about"];
  stats: SiteSettings["stats"];
  businessName: string;
}

/**
 * The house's own account of itself: the statement paragraph opening on a
 * slate drop cap beside the showroom print, the figures the owner entered set
 * as a ruled table (never counted up, never rounded), and the reasons as wall
 * text.
 */
export default function About({ about, stats, businessName }: AboutProps) {
  return (
    <>
      <section className="frame grid gap-12 section-gap-b lg:grid-cols-12 lg:gap-8">
        <figure className="mat self-start lg:col-span-5">
          <Image
            src={about.image}
            alt={`An interior furnished by ${businessName}`}
            width={1000}
            height={1250}
            sizes="(min-width: 1440px) 560px, (min-width: 1024px) 40vw, 100vw"
            quality={75}
            className="photo aspect-4/5 w-full object-cover"
          />
          <figcaption className="mt-3 text-sm text-muted">
            {about.yearsExperience} years furnishing homes and hotels across Nepal
          </figcaption>
        </figure>

        <article className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          {about.body.map((paragraph, i) => (
            <p key={paragraph} className={i === 0 ? "text-lg text-ink" : "text-ink-2"}>
              {paragraph}
            </p>
          ))}
          <ul className="ruled mt-4 text-ink">
            {about.highlights.map((item) => (
              <li key={item} className="py-3">
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      {stats.length > 0 && (
        <section aria-labelledby="figures-title" className="on-band">
          <section className="frame section-gap-s grid gap-12 lg:grid-cols-12 lg:gap-8">
            <h2 id="figures-title" className="text-paper lg:col-span-4">
              The trusted name in premium furnishing
            </h2>
            <dl className="ruled-on-ink grid lg:col-span-7 lg:col-start-6">
              {stats.map((stat) => (
                <section key={stat.id} className="flex items-baseline justify-between gap-6 py-5">
                  <dt className="text-on-ink-2">{stat.label}</dt>
                  <dd className="num font-display text-4xl font-normal text-brass">
                    {stat.value}
                    {stat.suffix}
                  </dd>
                </section>
              ))}
            </dl>
          </section>
        </section>
      )}

      <section aria-labelledby="reasons-title" className="frame section-gap">
        <h2 id="reasons-title">Why people choose us</h2>
        <ul className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <li key={reason.title} data-reveal="up" className="flex flex-col gap-3 border-t border-accent pt-5">
              <h3 className="text-2xl">
                {reason.title === "Years of expertise"
                  ? `${about.yearsExperience}+ years of expertise`
                  : reason.title}
              </h3>
              <p className="text-ink-2">{reason.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
