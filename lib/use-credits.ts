"use client";

import { useCallback } from "react";
import { readStoredJson, useStoredJson, writeStoredJson } from "./use-storage";

export type StoredCredits = {
  /** Kredit pokok + bonus yang tersisa. */
  remaining: number;
  /** Total kredit yang pernah dimiliki. */
  total: number;
  /** Paket yang dipilih (demo). */
  plan: "gratis" | "mahasiswa" | "profesor";
  period?: string;
};

const KEY = "risetra.credits.v1";

/** Jatah gratis awal untuk demo: cukup untuk mencoba beberapa aksi. */
export const FREE_CREDITS = 20;

/**
 * Biaya kredit demo per aksi. Angka ini diambil dari batas bawah tabel di
 * halaman Harga, supaya kredit yang berkurang di ruang kerja bisa dicocokkan
 * dengan yang tertulis di sana. Kredit tidak pernah dibeli atau ditagihkan.
 */
export const DEMO_COST = {
  judul: 2,
  draf: 2,
  parafrase: 1,
  referensi: 1,
  revisi: 2,
  ppt: 4,
} as const;

/** Nilai stabil untuk render server dan fallback. */
const DEFAULT_CREDITS: StoredCredits = {
  remaining: FREE_CREDITS,
  total: FREE_CREDITS,
  plan: "gratis",
};

function isStoredCredits(value: unknown): value is StoredCredits {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<StoredCredits>;
  return typeof v.remaining === "number" && typeof v.total === "number";
}

export function useCredits() {
  const raw = useStoredJson<unknown>("local", KEY, DEFAULT_CREDITS, DEFAULT_CREDITS);
  const credits: StoredCredits = isStoredCredits(raw) ? raw : DEFAULT_CREDITS;

  const spend = useCallback((amount: number): boolean => {
    const current = readStoredJson<unknown>("local", KEY, DEFAULT_CREDITS);
    const base: StoredCredits = isStoredCredits(current) ? current : DEFAULT_CREDITS;
    if (base.remaining < amount) return false;
    writeStoredJson<StoredCredits>("local", KEY, {
      ...base,
      remaining: base.remaining - amount,
    });
    return true;
  }, []);

  const topUp = useCallback((amount: number, plan: StoredCredits["plan"], period?: string) => {
    const current = readStoredJson<unknown>("local", KEY, DEFAULT_CREDITS);
    const base: StoredCredits = isStoredCredits(current) ? current : DEFAULT_CREDITS;
    writeStoredJson<StoredCredits>("local", KEY, {
      remaining: base.remaining + amount,
      total: base.total + amount,
      plan,
      period,
    });
  }, []);

  const resetCredits = useCallback(() => {
    writeStoredJson<StoredCredits>("local", KEY, DEFAULT_CREDITS);
  }, []);

  return { credits, spend, topUp, resetCredits };
}
