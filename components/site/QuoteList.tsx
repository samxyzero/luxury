"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ClipboardList, Mail, MessageCircle, X } from "lucide-react";
import { Drawer, DrawerHeader } from "@astryxdesign/core/Drawer";
import { Layout, LayoutContent, LayoutFooter } from "@astryxdesign/core/Layout";
import { useQuoteList } from "@/components/site/PinButton";
import { siteUrl } from "@/lib/seo";

interface QuoteListProps {
  businessName: string;
  whatsapp: string;
  email: string;
  /** Icon and count only, for the phone masthead. */
  isCompact?: boolean;
}

/**
 * The masthead's quote list: every range the visitor pinned, kept in this
 * browser, sent to the shop as one WhatsApp message (or one email) with a link
 * to each range, so the reply can quote the exact cloth.
 */
export default function QuoteList({ businessName, whatsapp, email, isCompact }: QuoteListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [list, setList, isReady] = useQuoteList();
  const count = isReady ? list.length : 0;

  const message = [
    `Hi ${businessName}, I'd like a quote for these ranges:`,
    ...list.map((item, i) => `${i + 1}. ${item.name} (${item.category}) ${siteUrl}/products/${item.slug}`),
  ].join("\n");

  const whatsappHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
  const mailHref = `mailto:${email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(message)}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="quiet-link inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 text-sm whitespace-nowrap text-ink"
        aria-haspopup="dialog"
        aria-label={`Quote list, ${count} ${count === 1 ? "range" : "ranges"}`}
      >
        <ClipboardList aria-hidden className={isCompact ? "size-5" : "size-4"} strokeWidth={1.5} />
        {!isCompact && "Quote list"}
        <data value={count} className="num text-muted">
          {count}
        </data>
      </button>

      <Drawer isOpen={isOpen} onOpenChange={setIsOpen} label="Your quote list" side="end" width={420}>
        <Layout
          header={
            <DrawerHeader
              title="Your quote list"
              subtitle="Kept on this device until you send it"
              onOpenChange={setIsOpen}
              hasDivider
            />
          }
          content={
            <LayoutContent padding={4}>
              {list.length === 0 ? (
                <section className="flex flex-col gap-4 text-ink-2">
                  <p>
                    Nothing on the list yet. Add a range from the catalogue and it waits here, so you
                    can ask about several in one message.
                  </p>
                  <p>
                    <Link href="/products" className="link" onClick={() => setIsOpen(false)}>
                      Open the catalogue
                    </Link>
                  </p>
                </section>
              ) : (
                <ul className="ruled">
                  {list.map((item) => (
                    <li key={item.slug} className="flex items-center gap-4 py-3">
                      <Image
                        src={item.image}
                        alt=""
                        width={56}
                        height={56}
                        sizes="56px"
                        quality={60}
                        className="photo size-14 shrink-0 object-cover"
                      />
                      <p className="flex min-w-0 flex-1 flex-col">
                        <Link
                          href={`/products/${item.slug}`}
                          className="quiet-link font-display text-lg text-ink"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                        <small className="text-xs text-muted">{item.category}</small>
                      </p>
                      <button
                        type="button"
                        onClick={() => setList((current) => current.filter((x) => x.slug !== item.slug))}
                        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill text-muted transition-colors duration-200 hover:bg-paper-2 hover:text-ink"
                        aria-label={`Remove ${item.name} from the quote list`}
                      >
                        <X aria-hidden className="size-4" strokeWidth={1.5} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </LayoutContent>
          }
          footer={
            list.length > 0 ? (
              <LayoutFooter hasDivider padding={4}>
                <nav aria-label="Send the quote list" className="flex flex-col gap-3">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn w-full">
                    <MessageCircle aria-hidden className="size-4" strokeWidth={1.5} />
                    Send the list on WhatsApp
                  </a>
                  <p className="flex items-center justify-between gap-4 text-sm">
                    <a href={mailHref} className="link inline-flex items-center gap-2">
                      <Mail aria-hidden className="size-4" strokeWidth={1.5} />
                      Email it instead
                    </a>
                    <button
                      type="button"
                      onClick={() => setList([])}
                      className="quiet-link min-h-11 cursor-pointer text-muted"
                    >
                      Clear the list
                    </button>
                  </p>
                </nav>
              </LayoutFooter>
            ) : null
          }
        />
      </Drawer>
    </>
  );
}
