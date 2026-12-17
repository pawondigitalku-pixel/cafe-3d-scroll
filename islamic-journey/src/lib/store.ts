"use client";

import { useSyncExternalStore } from "react";
import type { Adjustments, MethodId } from "./prayer";

/**
 * Lokasi tersimpan. `tz` (zona IANA) menentukan tanggal dan jam jadwal salat.
 * Data lama tanpa `tz` diselesaikan oleh `locationTimeZone()` tanpa mengubah data tersimpan.
 */
export interface SavedLocation {
  lat: number;
  lng: number;
  label: string;
  tz?: string;
  /** "city": dari daftar kota; "device": zona perangkat saat lokasi GPS direkam di tempat. */
  tzSource?: "city" | "device";
}

/** Semua data pribadi pengguna. Disimpan di perangkat; disinkronkan ke cloud bila berlisensi. */
export interface AppData {
  version: 1;
  updatedAt: number;
  settings: {
    name: string;
    location: SavedLocation | null;
    method: MethodId;
    madhab: "shafi" | "hanafi";
    adjust: Adjustments;
    hijriOffset: number;
    theme: "system" | "light" | "dark";
    arabicSize: number; // px
    showLatin: boolean;
    showTranslation: boolean;
    qari: string;
    notify: boolean;
    notifyBeforeMin: number;
    autoSync: boolean;
    language: "id";
  };
  quran: {
    lastRead: { surah: number; ayah: number; name: string; at: number } | null;
    bookmarks: { surah: number; ayah: number; name: string; at: number }[];
    dailyTargetAyah: number;
    /** ayat yang ditandai sudah dibaca per tanggal (yyyy-mm-dd) */
    readLog: Record<string, number>;
    /** kunci "surah:ayah" yang sudah dibaca di putaran khatam saat ini */
    khatam: { round: number; read: Record<string, true>; startedAt: number };
  };
  tracker: Record<string, DayRecord>;
  targets: { sunnahPerDay: number; tilawahAyah: number; dzikirCount: number };
  dzikir: {
    tasbih: { count: number; target: number; label: string };
    history: { date: string; label: string; count: number; at: number }[];
    session: Record<string, Record<string, number>>; // date -> itemId -> count
  };
  ramadan: Record<string, RamadanDay>; // yyyy-mm-dd
  ramadanTargets: { khatam: number; sedekah: number };
  journal: JournalEntry[];
}

export type FardhKey = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";

/**
 * Rincian satu salat wajib yang ditandai. Kunci tracker (`tracker[tanggal]`) adalah
 * `prayer_date`: tanggal jadwal salat di lokasi, bukan tanggal saat tombol ditekan.
 */
export interface FardhMark {
  /** waktu masuk salat menurut jadwal (ISO, UTC), bila lokasi diketahui */
  prayerTime?: string;
  /** saat pengguna menandai (ISO, UTC) */
  completedAt: string;
  /** zona IANA lokasi saat ditandai */
  tz: string;
}

export interface DayRecord {
  fardh: Partial<Record<FardhKey, boolean>>;
  /** Opsional; catatan lama tidak memilikinya dan tidak diubah. */
  fardhLog?: Partial<Record<FardhKey, FardhMark>>;
  sunnah: Record<string, boolean>;
  tilawah: number;
  dzikir: boolean;
  sedekah: boolean;
  puasa: boolean;
}

export interface RamadanDay {
  puasa?: boolean;
  tarawih?: boolean;
  tilawahAyah?: number;
  sedekah?: number;
  catatan?: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  kind: "refleksi" | "tadabbur" | "target";
  title: string;
  body: string;
  ref?: string;
  done?: boolean;
  at: number;
}

export const DEFAULT_DATA: AppData = {
  version: 1,
  updatedAt: 0,
  settings: {
    name: "",
    location: null,
    method: "kemenag",
    madhab: "shafi",
    adjust: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 },
    hijriOffset: 0,
    theme: "system",
    arabicSize: 30,
    showLatin: true,
    showTranslation: true,
    qari: "05",
    notify: false,
    notifyBeforeMin: 0,
    autoSync: true,
    language: "id",
  },
  quran: {
    lastRead: null,
    bookmarks: [],
    dailyTargetAyah: 20,
    readLog: {},
    khatam: { round: 1, read: {}, startedAt: 0 },
  },
  tracker: {},
  targets: { sunnahPerDay: 2, tilawahAyah: 20, dzikirCount: 100 },
  dzikir: { tasbih: { count: 0, target: 33, label: "Subhanallah" }, history: [], session: {} },
  ramadan: {},
  ramadanTargets: { khatam: 1, sedekah: 0 },
  journal: [],
};

const KEY = "ij:data:v1";
const listeners = new Set<() => void>();
let cache: AppData | null = null;

function merge<T>(base: T, incoming: unknown): T {
  if (typeof base !== "object" || base === null || Array.isArray(base)) {
    return (incoming === undefined ? base : incoming) as T;
  }
  if (typeof incoming !== "object" || incoming === null || Array.isArray(incoming)) return base;
  const out: Record<string, unknown> = { ...(incoming as Record<string, unknown>) };
  for (const k of Object.keys(base as object)) {
    out[k] = merge((base as Record<string, unknown>)[k], (incoming as Record<string, unknown>)[k]);
  }
  return out as T;
}

/** Menerima data dari cadangan/cloud dengan aman: kolom asing diabaikan, kolom kurang diisi default. */
export function normalize(raw: unknown): AppData {
  const d = merge(DEFAULT_DATA, raw);
  d.version = 1;
  if (typeof d.updatedAt !== "number") d.updatedAt = 0;
  return d;
}

function read(): AppData {
  if (cache) return cache;
  if (typeof window === "undefined") return DEFAULT_DATA;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? normalize(JSON.parse(raw)) : DEFAULT_DATA;
  } catch {
    cache = DEFAULT_DATA;
  }
  return cache;
}

function emit() {
  listeners.forEach((l) => l());
}

export function getData(): AppData {
  return read();
}

export function setData(next: AppData | ((d: AppData) => AppData), opts: { touch?: boolean } = {}) {
  const prev = read();
  const value = typeof next === "function" ? next(prev) : next;
  cache = opts.touch === false ? value : { ...value, updatedAt: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* penyimpanan penuh atau mode privat */
  }
  emit();
}

/** Ubah sebagian data dengan fungsi yang menerima salinan bertingkat. */
export function update(fn: (draft: AppData) => void) {
  setData((d) => {
    const draft = structuredClone(d);
    fn(draft);
    return draft;
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useData(): AppData {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_DATA);
}

/** true setelah hidrasi; dipakai agar UI tidak berkedip dari data default ke data tersimpan. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function emptyDay(): DayRecord {
  return { fardh: {}, sunnah: {}, tilawah: 0, dzikir: false, sedekah: false, puasa: false };
}
