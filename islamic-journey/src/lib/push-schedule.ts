import { FARDH, PRAYER_LABEL, scheduleFor, type Adjustments, type MethodId, type PrayerKey } from "./prayer.ts";

/** Preferensi pengingat yang disimpan server untuk satu langganan push. */
export interface ReminderPrefs {
  lat: number;
  lng: number;
  method: MethodId;
  madhab: "shafi" | "hanafi";
  adjust: Partial<Adjustments>;
  /** zona waktu IANA perangkat, mis. "Asia/Jakarta" */
  tz: string;
  beforeMin: number;
  label: string;
}

export interface DueReminder {
  key: PrayerKey;
  prayerAt: Date;
  fireAt: Date;
  title: string;
  body: string;
}

export function isValidTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Tanggal kalender (y, m, d) di zona waktu `tz` untuk instan `at`. */
function ymdIn(tz: string, at: Date): [number, number, number] {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(at);
  const n = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return [n("year"), n("month"), n("day")];
}

function timeIn(tz: string, d: Date): string {
  return new Intl.DateTimeFormat("id-ID", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(d).replace(".", ":");
}

/**
 * Pengingat yang jatuh tempo pada `now`: waktu kirim sudah lewat, belum lebih dari `graceMs`,
 * dan lebih baru dari pengiriman terakhir. Dipanggil berkala oleh cron (mis. tiap 5 menit).
 */
export function dueReminder(p: ReminderPrefs, now: Date, lastSentAt: Date | null, graceMs = 10 * 60_000): DueReminder | null {
  const [y, m, d] = ymdIn(p.tz, now);
  let best: { key: PrayerKey; prayerAt: Date; fireAt: Date } | null = null;
  for (const offset of [-1, 0, 1]) {
    // adhan membaca komponen tanggal; jam diabaikan, hasilnya instan UTC yang benar.
    const s = scheduleFor(new Date(y, m - 1, d + offset, 12), p);
    for (const key of FARDH) {
      const prayerAt = s[key];
      const fireAt = new Date(prayerAt.getTime() - p.beforeMin * 60_000);
      const age = now.getTime() - fireAt.getTime();
      if (age < 0 || age >= graceMs) continue;
      if (lastSentAt && fireAt <= lastSentAt) continue;
      if (!best || fireAt > best.fireAt) best = { key, prayerAt, fireAt };
    }
  }
  if (!best) return null;
  const name = PRAYER_LABEL[best.key];
  return {
    ...best,
    title: p.beforeMin ? `${p.beforeMin} menit lagi ${name}` : `Waktu ${name}`,
    body: `${name} pukul ${timeIn(p.tz, best.prayerAt)} · ${p.label}`,
  };
}
