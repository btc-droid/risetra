"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Penyimpanan JSON kecil di localStorage/sessionStorage yang aman untuk SSR.
 *
 * - Server (dan hidrasi) memakai `serverValue` agar HTML server dan klien cocok.
 * - Setelah hidrasi, React membaca snapshot langsung dari penyimpanan lewat
 *   useSyncExternalStore, jadi tidak ada setState di dalam useEffect.
 * - Snapshot di-cache per (kind, key, raw) supaya referensinya stabil dan
 *   useSyncExternalStore tidak terjebak render tanpa henti.
 */

export type StorageKind = "local" | "session";

type CacheEntry = { raw: string | null; value: unknown };

const snapshotCache = new Map<string, CacheEntry>();
const listeners = new Map<string, Set<() => void>>();

function getStorage(kind: StorageKind): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return kind === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

function cacheKey(kind: StorageKind, key: string): string {
  return `${kind}:${key}`;
}

function emit(key: string) {
  const set = listeners.get(key);
  if (!set) return;
  for (const listener of set) listener();
}

/**
 * Baca nilai JSON dari penyimpanan. Bila belum ada atau rusak, kembalikan
 * `fallback` tanpa menulis apa pun (penulisan hanya terjadi saat aksi pengguna).
 */
export function readStoredJson<T>(kind: StorageKind, key: string, fallback: T): T {
  const storage = getStorage(kind);
  if (!storage) return fallback;

  let raw: string | null = null;
  try {
    raw = storage.getItem(key);
  } catch {
    return fallback;
  }
  const ck = cacheKey(kind, key);
  const cached = snapshotCache.get(ck);
  if (raw === null) {
    // Penyimpanan bisa diblokir (mode privat): pakai nilai yang sudah ditulis di sesi ini.
    return cached ? (cached.value as T) : fallback;
  }
  if (cached && cached.raw === raw) return cached.value as T;

  let value: T;
  try {
    value = JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
  snapshotCache.set(ck, { raw, value });
  return value;
}

/** Tulis nilai JSON dan beri tahu semua komponen yang berlangganan. */
export function writeStoredJson<T>(kind: StorageKind, key: string, value: T): void {
  const storage = getStorage(kind);
  try {
    storage?.setItem(key, JSON.stringify(value));
  } catch {
    // Penyimpanan penuh atau diblokir: nilai tetap hidup di cache memori.
  }
  snapshotCache.set(cacheKey(kind, key), { raw: JSON.stringify(value), value });
  emit(key);
}

function subscribeKey(kind: StorageKind, key: string) {
  return (onChange: () => void) => {
    let set = listeners.get(key);
    if (!set) {
      set = new Set();
      listeners.set(key, set);
    }
    set.add(onChange);

    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) {
        // Data berubah dari tab lain: buang cache supaya dibaca ulang.
        snapshotCache.delete(cacheKey(kind, key));
        onChange();
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      set?.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  };
}

/**
 * Hook untuk membaca nilai JSON dari penyimpanan peramban.
 * `fallback` dan `serverValue` harus berupa nilai stabil (konstanta modul).
 */
export function useStoredJson<T>(
  kind: StorageKind,
  key: string,
  fallback: T,
  serverValue: T,
): T {
  const subscribe = useCallback((cb: () => void) => subscribeKey(kind, key)(cb), [kind, key]);
  const getSnapshot = useCallback(
    () => readStoredJson<T>(kind, key, fallback),
    [kind, key, fallback],
  );
  const getServerSnapshot = useCallback(() => serverValue, [serverValue]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const noopSubscribe = () => () => {};

/**
 * Bernilai false saat render server & hidrasi, lalu true setelah hidrasi.
 * Dipakai supaya komponen tidak menampilkan data peramban sebelum waktunya.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
