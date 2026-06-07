import { siteConfig } from "@/data/siteConfig";
import type { StoredRecord } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: siteConfig.currency,
  }).format(value);
}

export function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getRecords<T = StoredRecord>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(key) || "[]") as T[];
  } catch {
    return [];
  }
}

export function saveRecord<T extends Record<string, unknown>>(key: string, record: T) {
  if (typeof window === "undefined") return;
  const records = getRecords<T>(key);
  window.localStorage.setItem(key, JSON.stringify([{ ...record, createdAt: new Date().toISOString() }, ...records]));
}

export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(window.localStorage.getItem(key) || "") as T;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(key: string, value: T) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}

export function cartIdentity(input: unknown) {
  return JSON.stringify(input);
}
