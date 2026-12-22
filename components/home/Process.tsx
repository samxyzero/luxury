import CountUp from "@/components/fx/CountUp";
import { PROCESS_STEPS } from "@/lib/navigation";
import type { SiteSettings } from "@/types/content";

/**
 * How a room gets dressed, as four steps across the page, each under a large
 * numeral and a rule that draws in as it arrives; beneath them, the house's
 * own figures counting up once.
 */
export default function Process({ stats }: { stats: SiteSettings["stats"] }) {
  return (
    <section aria-labelledby="process-title" className="on-band">
      <section className="frame section-gap">
        <h2 id="process-title" data-reveal="up" className="max-w-3xl text-paper">
          One team, first call to final fitting
        </h2>

        <ol className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title} data-reveal="up" className={`step-${i} flex flex-col gap-4`}>
              <data value={i + 1} className="num font-display text-7xl leading-none font-normal text-brass">
                0{i + 1}
              </data>
              <hr data-reveal="line" className={`step-${i + 2} border-brass/50`} />
              <h3 className="text-2xl text-paper">{step.title}</h3>
              <p className="text-sm text-on-ink-2">{step.body}</p>
            </li>
          ))}
        </ol>

        {stats.length > 0 && (
          <ul aria-label="The house in figures" className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-brass/30 pt-12 sm:mt-24 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <li key={stat.id} data-reveal="up" className={`step-${i} flex flex-col-reverse gap-2`}>
                <small className="text-sm text-on-ink-2">{stat.label}</small>
                <strong className="font-display text-5xl leading-none font-normal text-paper sm:text-6xl">
                  <CountUp value={stat.value} className="num" />
                  {stat.suffix}
                </strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
