import { CITIES } from "./cities.ts";
import type { PrayerOptions } from "./prayer.ts";
import type { AppData, SavedLocation } from "./store";
import { deviceTimeZone, isValidTimeZone, localDate, type LocalDate } from "./zoned.ts";

/**
 * Zona IANA untuk lokasi tersimpan:
 * 1. `tz` yang tersimpan bersama lokasi;
 * 2. untuk data lama tanpa `tz`: zona kota di daftar yang labelnya sama;
 * 3. untuk lokasi GPS lama tanpa `tz`: zona perangkat (lokasi itu direkam di tempat).
 * Tidak menulis ulang data tersimpan.
 */
export function locationTimeZone(loc: SavedLocation, fallback: () => string = deviceTimeZone): string {
  if (isValidTimeZone(loc.tz)) return loc.tz;
  const city = CITIES.find((c) => c.label === loc.label);
  if (city) return city.tz;
  return fallback();
}

type Settings = Pick<AppData["settings"], "location" | "method" | "madhab" | "adjust">;

/** Parameter jadwal dari pengaturan, atau null bila lokasi belum diatur. */
export function prayerOptions(s: Settings, fallback?: () => string): PrayerOptions | null {
  const loc = s.location;
  if (!loc) return null;
  return { lat: loc.lat, lng: loc.lng, tz: locationTimeZone(loc, fallback), method: s.method, madhab: s.madhab, adjust: s.adjust };
}

/**
 * Zona yang dipakai aplikasi untuk "hari ini" (tracker, Ramadan, catatan harian):
 * zona lokasi bila ada, selain itu zona perangkat.
 */
export function appTimeZone(s: Pick<AppData["settings"], "location">, fallback: () => string = deviceTimeZone): string {
  return s.location ? locationTimeZone(s.location, fallback) : fallback();
}

export function appToday(s: Pick<AppData["settings"], "location">, now: Date, fallback?: () => string): LocalDate {
  return localDate(appTimeZone(s, fallback), now);
}

/** Lokasi dari daftar kota, beserta zonanya. */
export function cityLocation(label: string): SavedLocation | null {
  const c = CITIES.find((x) => x.label === label);
  return c ? { lat: c.lat, lng: c.lng, label: c.label, tz: c.tz, tzSource: "city" } : null;
}

/** Lokasi GPS. Zona perangkat direkam saat itu juga karena pengguna sedang berada di lokasi tersebut. */
export function gpsLocation(lat: number, lng: number, tz: string = deviceTimeZone()): SavedLocation {
  return { lat: Math.round(lat * 1e4) / 1e4, lng: Math.round(lng * 1e4) / 1e4, label: "Lokasi saya", tz, tzSource: "device" };
}
