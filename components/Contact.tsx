"use client";

import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import MapEmbed from "@/components/MapEmbed";
import Timetable from "@/components/site/Timetable";
import {
  EMPTY_DRAFT,
  STORAGE_KEYS,
  clearStored,
  isEnquiryDraft,
  useStored,
  type EnquiryDraft,
} from "@/lib/storage";
import type { SiteSettings } from "@/types/content";

interface ContactProps {
  site: SiteSettings;
  /** Pages that already carry the heading (Contact) leave it out here. */
  hasHeading?: boolean;
}

type Status = "idle" | "submitting" | "success" | "error";
type Field = keyof EnquiryDraft;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(draft: EnquiryDraft): Partial<Record<Field, string>> {
  const problems: Partial<Record<Field, string>> = {};
  if (!draft.name.trim()) problems.name = "Tell us your name";
  if (!EMAIL.test(draft.email.trim())) problems.email = "An email address we can reply to";
  if (!draft.message.trim()) problems.message = "A line about the space or the range";
  return problems;
}

/**
 * The enquiry, as a letterpress card on cotton stock, beside the quicker ways
 * in (most conversations here start on WhatsApp or the phone, so those come
 * first) and the showroom's address and hours.
 *
 * The half-written message is kept in this browser as it is typed, so closing
 * the tab or following a link to check a range loses nothing; it is cleared
 * once the message is sent.
 */
export default function Contact({ site, hasHeading = true }: ContactProps) {
  const [draft, setDraft, isReady] = useStored(STORAGE_KEYS.enquiryDraft, EMPTY_DRAFT, isEnquiryDraft);
  const [status, setStatus] = useState<Status>("idle");
  const [problems, setProblems] = useState<Partial<Record<Field, string>>>({});

  const hasDraft = isReady && Object.values(draft).some((value) => value.trim() !== "");

  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hi Luxury Enterprises, I'd like to get a quote."
  )}`;

  const update = (field: Field) => (value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    if (problems[field]) setProblems((current) => ({ ...current, [field]: undefined }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = check(draft);
    setProblems(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      clearStored(STORAGE_KEYS.enquiryDraft);
    } catch {
      setStatus("error");
    }
  }

  const statusFor = (field: Field) =>
    problems[field] ? { type: "error" as const, message: problems[field] } : undefined;

  return (
    <section aria-labelledby={hasHeading ? "contact-title" : undefined} aria-label={hasHeading ? undefined : "Contact"} className="frame section-gap-b">
      {hasHeading && (
        <header className="grid gap-6 border-t border-accent pt-10 lg:grid-cols-12 lg:items-end">
          <h2 id="contact-title" className="lg:col-span-7">
            Let us furnish something beautiful
          </h2>
          <p className="text-ink-2 lg:col-span-4 lg:col-start-9">
            Reach out for a quote, a consultation, or simply to visit our showroom on{" "}
            {site.address.line1}, {site.address.city}.
          </p>
        </header>
      )}

      <section className={`grid gap-16 lg:grid-cols-12 lg:gap-8 ${hasHeading ? "mt-12" : ""}`}>
        <aside className="flex flex-col gap-12 lg:col-span-5">
          <ul className="ruled">
            {[
              { href: whatsappHref, external: true, Icon: MessageCircle, label: "WhatsApp", value: "Fastest reply" },
              { href: `tel:${site.phone}`, external: false, Icon: Phone, label: "Call", value: site.phoneDisplay },
              {
                href: site.address.mapsUrl,
                external: true,
                Icon: MapPin,
                label: "Directions",
                value: `${site.address.area}, ${site.address.city}`,
              },
            ].map(({ href, external, Icon, label, value }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-16 items-center gap-4 py-3 text-ink transition-colors duration-200 hover:bg-paper-2"
                >
                  <Icon aria-hidden className="size-5 text-muted" strokeWidth={1.5} />
                  <strong className="font-display text-xl font-normal">{label}</strong>
                  <small className="num ml-auto text-sm text-muted group-hover:text-ink">{value}</small>
                </a>
              </li>
            ))}
          </ul>

          <dl className="grid gap-6 text-sm sm:grid-cols-2">
            <section className="flex flex-col gap-1">
              <dt className="text-muted">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="link whitespace-nowrap">
                  {site.email}
                </a>
              </dd>
            </section>
            <section className="flex flex-col gap-1">
              <dt className="text-muted">Visit our store</dt>
              <dd className="text-ink">
                {site.address.line1}, {site.address.city} {site.address.postalCode}
              </dd>
            </section>
          </dl>

          <Timetable hours={site.hours} caption="Business hours" />
          <MapEmbed embedUrl={site.address.mapEmbedUrl} title={`${site.businessName} location`} />
        </aside>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="stock flex flex-col gap-6 self-start p-8 sm:p-12 lg:col-span-6 lg:col-start-7"
        >
          <header className="flex flex-col gap-2">
            <h2 className="text-3xl">Send a message</h2>
            <p className="text-sm text-muted">
              {hasDraft ? "Your draft is kept on this device until it is sent." : "Name, email and a line about the space are enough to start."}
            </p>
          </header>

          <section className="grid gap-6 sm:grid-cols-2">
            <TextInput
              size="lg"
              label="Name"
              htmlName="name"
              value={draft.name}
              onChange={update("name")}
              isRequired
              autoComplete="name"
              placeholder="Your name"
              status={statusFor("name")}
            />
            <TextInput
              size="lg"
              label="Phone"
              htmlName="phone"
              type="tel"
              inputMode="tel"
              value={draft.phone}
              onChange={update("phone")}
              autoComplete="tel"
              placeholder="98X-XXXXXXX"
            />
          </section>
          <TextInput
            size="lg"
            label="Email"
            htmlName="email"
            type="email"
            inputMode="email"
            value={draft.email}
            onChange={update("email")}
            isRequired
            autoComplete="email"
            placeholder="you@email.com"
            status={statusFor("email")}
          />
          <TextArea
            size="lg"
            label="Message"
            htmlName="message"
            value={draft.message}
            onChange={update("message")}
            isRequired
            rows={5}
            placeholder="Tell us about your project"
            status={statusFor("message")}
          />

          <p className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="submit" disabled={status === "submitting"} className="btn btn-solid">
              <Send aria-hidden className="size-4" strokeWidth={1.5} />
              {status === "submitting" ? "Sending" : "Send message"}
            </button>
            {hasDraft && status !== "submitting" && (
              <button
                type="button"
                onClick={() => {
                  clearStored(STORAGE_KEYS.enquiryDraft);
                  setProblems({});
                }}
                className="quiet-link min-h-11 cursor-pointer text-sm text-muted"
              >
                Clear the form
              </button>
            )}
          </p>

          <p role="status" aria-live="polite" className="text-sm">
            {status === "success" && <strong className="font-normal text-success">Thank you. We&apos;ll be in touch shortly.</strong>}
            {status === "error" && (
              <strong className="font-normal text-error">
                Something went wrong. Please email us directly at{" "}
                <a href={`mailto:${site.email}`} className="link">
                  {site.email}
                </a>
                .
              </strong>
            )}
          </p>
        </form>
      </section>
    </section>
  );
}
