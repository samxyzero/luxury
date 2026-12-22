import {
  Building2,
  Home,
  Layers,
  LifeBuoy,
  MessageCircle,
  Package,
  Ruler,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/types/content";

/** Admin picks an icon by name; unknown names fall back to the house. */
const ICONS: Record<string, LucideIcon> = {
  home: Home,
  "building-2": Building2,
  ruler: Ruler,
  layers: Layers,
  package: Package,
  "message-circle": MessageCircle,
  truck: Truck,
  wrench: Wrench,
  "life-buoy": LifeBuoy,
};

/**
 * What the shop does, as a ruled list: one service a row, numbered in bronze
 * Playfair, the name with the icon the admin chose for it, what it covers
 * beside it.
 */
export default function Services({ services }: { services: Service[] }) {
  return (
    <ol className="frame ruled section-gap-b">
      {services.map((service, i) => {
        const Icon = ICONS[service.icon] ?? Home;
        return (
          <li key={service.id} data-reveal="up" className="grid gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-12">
            <data value={i + 1} className="num font-display text-5xl leading-none text-accent md:col-span-2">
              {String(i + 1).padStart(2, "0")}
            </data>
            <h2 className="flex items-start gap-3 text-3xl md:col-span-5">
              <Icon aria-hidden className="mt-2 size-5 shrink-0 text-muted" strokeWidth={1.5} />
              {service.title}
            </h2>
            <p className="max-w-prose text-ink-2 md:col-span-5 md:col-start-8">{service.description}</p>
          </li>
        );
      })}
    </ol>
  );
}
