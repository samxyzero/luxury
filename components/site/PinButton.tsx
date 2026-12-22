"use client";

import { Check, Plus } from "lucide-react";
import {
  EMPTY_LIST,
  STORAGE_KEYS,
  isSavedRangeList,
  useStored,
  type SavedRange,
} from "@/lib/storage";

/** The most ranges a list keeps: a WhatsApp message still reads at this length. */
export const QUOTE_LIST_LIMIT = 24;

export function useQuoteList() {
  return useStored(STORAGE_KEYS.quoteList, EMPTY_LIST, isSavedRangeList);
}

interface PinButtonProps {
  range: SavedRange;
  /** `button` is the outlined control; `link` sits in a line of text. */
  look?: "button" | "link";
}

/**
 * Adds a range to the visitor's quote list, kept in this browser. The list is
 * sent as one WhatsApp message from the masthead, so asking about five ranges
 * is one conversation rather than five.
 */
export default function PinButton({ range, look = "button" }: PinButtonProps) {
  const [list, setList, isReady] = useQuoteList();
  const isPinned = list.some((item) => item.slug === range.slug);
  const isFull = !isPinned && list.length >= QUOTE_LIST_LIMIT;

  const toggle = () =>
    setList((current) =>
      current.some((item) => item.slug === range.slug)
        ? current.filter((item) => item.slug !== range.slug)
        : [...current, range].slice(-QUOTE_LIST_LIMIT)
    );

  const Icon = isPinned ? Check : Plus;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isPinned}
      disabled={!isReady || isFull}
      title={isFull ? `A quote list holds ${QUOTE_LIST_LIMIT} ranges` : undefined}
      className={
        look === "button"
          ? "btn"
          : "link inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
      }
    >
      <Icon aria-hidden className="size-4" strokeWidth={1.5} />
      {isPinned ? "On your quote list" : "Add to quote list"}
    </button>
  );
}
