import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  whatsapp: string;
  message?: string;
}

/**
 * WhatsApp is how most of the shop's conversations start, so it stays within
 * reach on every page: a small card-stock tab in the corner, still, with no
 * entrance and no bounce. On a phone it is the icon alone.
 */
export default function WhatsAppButton({
  whatsapp,
  message = "Hi Luxury Enterprises, I'd like to get a quote.",
}: WhatsAppButtonProps) {
  const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-pill border border-ink bg-card px-3 text-sm text-ink shadow-card transition-colors duration-200 hover:bg-ink hover:text-paper sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle aria-hidden className="size-5 shrink-0" strokeWidth={1.5} />
      <small className="hidden text-sm sm:inline">WhatsApp us</small>
    </a>
  );
}
