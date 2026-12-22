import Breadcrumb from "@/components/site/Breadcrumb";
import type { Crumb } from "@/lib/seo";

interface PageHeaderProps {
  /** The path below Home; the last crumb is this page. */
  trail: Crumb[];
  title: string;
  intro?: string;
  /** Rendered beside the title on wide screens: a count, an action. */
  aside?: React.ReactNode;
}

/**
 * The head of every inner page: a breadcrumb (with its BreadcrumbList data),
 * a bronze hairline, the page's one h1 in Playfair, and a short paragraph.
 */
export default function PageHeader({ trail, title, intro, aside }: PageHeaderProps) {
  return (
    <header className="frame pt-10 pb-16 sm:pt-14 lg:pb-24">
      <Breadcrumb trail={trail} />
      <section className="mt-8 grid gap-8 border-t border-accent pt-10 lg:grid-cols-12 lg:items-end">
        <hgroup className="flex flex-col gap-6 lg:col-span-8">
          <h1 className="rise rise-now text-display-s">{title}</h1>
          {intro && <p className="rise rise-soon lead text-ink-2">{intro}</p>}
        </hgroup>
        {aside && <aside className="lg:col-span-4 lg:justify-self-end">{aside}</aside>}
      </section>
    </header>
  );
}
