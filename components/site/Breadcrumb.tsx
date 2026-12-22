import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/** The trail from Home to this page, with its BreadcrumbList data. */
export default function Breadcrumb({ trail }: { trail: Crumb[] }) {
  const full: Crumb[] = [{ name: "Home", path: "/" }, ...trail];

  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={breadcrumbJsonLd(full)} />
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        {full.map((crumb, i) => {
          const isLast = i === full.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {i > 0 && <small aria-hidden>/</small>}
              <Link
                href={crumb.path}
                aria-current={isLast ? "page" : undefined}
                className={isLast ? "quiet-link text-ink" : "quiet-link"}
              >
                {crumb.name}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
