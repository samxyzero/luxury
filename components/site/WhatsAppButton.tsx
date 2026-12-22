"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  whatsapp: string;
  message?: string;
}

/**
 * WhatsApp is how most of the shop's conversations start, so it stays within
 * reach on every page: a small navy tab in the corner, still, with no
 * entrance and no bounce. On a phone it is the icon alone. A product page
 * carries its own ask bar on phones, so the button stands aside there.
 */
export default function WhatsAppButton({
  whatsapp,
  message = "Hi Luxury Enterprises, I'd like to get a quote.",
}: WhatsAppButtonProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/products/")) return null;
  const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-pill border border-brass/60 bg-band px-3 text-sm text-paper shadow-card transition-colors duration-200 hover:border-brass hover:bg-brass hover:text-band sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle aria-hidden className="size-5 shrink-0" strokeWidth={1.5} />
      <small className="hidden text-sm text-inherit sm:inline">WhatsApp us</small>
    </a>
  );
}
