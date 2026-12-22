import { PROCESS_STEPS } from "@/lib/navigation";

/**
 * How a room gets dressed, set as a ruled table: the step in the small serif,
 * what happens in it beside. No icons and no arrows; the order is the numbers.
 */
export default function Process() {
  return (
    <section aria-labelledby="process-title" className="border-y border-rule bg-paper-2">
      <section className="frame section-gap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <header className="flex flex-col gap-6 lg:col-span-4">
          <h2 id="process-title">One team, first call to final fitting</h2>
          <p className="dropcap text-ink-2">
            No handing off to third-party fitters, and no guessing at sizes. The people who quote the
            job are the people who finish it.
          </p>
        </header>

        <ol className="ruled lg:col-span-7 lg:col-start-6">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title} className="grid grid-cols-12 gap-4 py-8">
              <data value={i + 1} className="num col-span-2 font-display text-3xl font-light text-muted sm:col-span-1">
                {i + 1}
              </data>
              <h3 className="col-span-10 text-2xl sm:col-span-4">{step.title}</h3>
              <p className="col-span-12 text-ink-2 sm:col-span-7">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
