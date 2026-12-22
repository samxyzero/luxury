"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * Small, typed localStorage for the visitor's own state: the ranges on their
 * quote list, which side of the business they are furnishing for, a half
 * written enquiry and the ranges they looked at last.
 *
 * Read through useSyncExternalStore, so the server render and the first client
 * render agree (the server snapshot is always "nothing stored") and every
 * component reading a key updates together, in this tab and in any other tab
 * open on the site.
 *
 * Every key is versioned. A change to a stored shape bumps the version, and
 * the old value is simply never read again, rather than parsed into something
 * that no longer fits.
 */
export const STORAGE_KEYS = {
  quoteList: "le.v1.quote-list",
  range: "le.v1.range",
  enquiryDraft: "le.v1.enquiry-draft",
  recent: "le.v1.recent",
} as const;

type Key = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

const listeners = new Map<string, Set<() => void>>();

/**
 * Where values live when localStorage refuses (Safari private mode, storage
 * disabled, quota full): kept for this page view only, so a controlled field
 * still types instead of freezing on a value that never saves.
 */
const memory = new Map<string, string | null>();

function emit(key: string) {
  listeners.get(key)?.forEach((listener) => listener());
}

function readRaw(key: string): string | null {
  if (memory.has(key)) return memory.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
  emit(key);
}

function subscribe(key: string, listener: () => void) {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(listener);

  // Another tab wrote the same key.
  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    set.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * A stored JSON value. The snapshot is the raw string (stable between reads),
 * parsed once per change; a value that fails `isValid` reads as the fallback.
 */
export function useStored<T>(
  key: Key,
  fallback: T,
  isValid: (value: unknown) => value is T
): [T, (next: T | ((previous: T) => T)) => void, boolean] {
  const raw = useSyncExternalStore(
    useCallback((listener) => subscribe(key, listener), [key]),
    () => readRaw(key),
    () => null
  );

  // Whether this render can see storage at all. False during the server render
  // and hydration, so callers can hold back UI that depends on stored state.
  const isReady = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const value = useMemo(() => {
    if (raw === null) return fallback;
    try {
      const parsed: unknown = JSON.parse(raw);
      return isValid(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
    // `fallback` and `isValid` are expected to be stable module-level values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw]);

  const set = useCallback(
    (next: T | ((previous: T) => T)) => {
      const current = (() => {
        const stored = readRaw(key);
        if (stored === null) return fallback;
        try {
          const parsed: unknown = JSON.parse(stored);
          return isValid(parsed) ? parsed : fallback;
        } catch {
          return fallback;
        }
      })();
      const resolved =
        typeof next === "function" ? (next as (previous: T) => T)(current) : next;
      writeRaw(key, resolved === null ? null : JSON.stringify(resolved));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key]
  );

  return [value, set, isReady];
}

function noopSubscribe() {
  return () => {};
}

export function clearStored(key: Key) {
  writeRaw(key, null);
}

/* ---------------------------------------------------------------- shapes */

/** Enough of a product to draw it without asking the server again. */
export interface SavedRange {
  slug: string;
  name: string;
  category: string;
  image: string;
}

export function isSavedRangeList(value: unknown): value is SavedRange[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        typeof (item as SavedRange).slug === "string" &&
        typeof (item as SavedRange).name === "string" &&
        typeof (item as SavedRange).category === "string" &&
        typeof (item as SavedRange).image === "string"
    )
  );
}

export type RangeSide = "homes" | "hotels";

export function isRangeSide(value: unknown): value is RangeSide {
  return value === "homes" || value === "hotels";
}

export interface EnquiryDraft {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export function isEnquiryDraft(value: unknown): value is EnquiryDraft {
  if (value === null || typeof value !== "object") return false;
  const draft = value as EnquiryDraft;
  return ["name", "phone", "email", "message"].every(
    (field) => typeof draft[field as keyof EnquiryDraft] === "string"
  );
}

export const EMPTY_LIST: SavedRange[] = [];
export const EMPTY_DRAFT: EnquiryDraft = { name: "", phone: "", email: "", message: "" };
