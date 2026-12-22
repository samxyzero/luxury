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
 * What the shop does, as a ruled list: one service a row, its icon in the
 * muted ink, the name in the small serif, what it covers beside it.
 */
export default function Services({ services }: { services: Service[] }) {
  return (
    <ul className="frame ruled section-gap-b">
      {services.map((service) => {
        const Icon = ICONS[service.icon] ?? Home;
        return (
          <li key={service.id} className="grid gap-4 py-10 md:grid-cols-12 md:gap-8">
            <Icon aria-hidden className="size-5 text-muted md:col-span-1 md:mt-2" strokeWidth={1.5} />
            <h2 className="text-3xl md:col-span-4">{service.title}</h2>
            <p className="max-w-prose text-ink-2 md:col-span-6 md:col-start-7">{service.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
