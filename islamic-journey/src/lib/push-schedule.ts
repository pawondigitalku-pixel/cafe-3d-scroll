import { FARDH, PRAYER_LABEL, nextPrayer, scheduleOn, type Adjustments, type MethodId, type PrayerKey, type PrayerOptions } from "./prayer.ts";
import { addDays, clockTime, isValidTimeZone as validTz, localDate } from "./zoned.ts";

/** Preferensi pengingat yang disimpan server untuk satu langganan push. */
export interface ReminderPrefs {
  lat: number;
  lng: number;
  method: MethodId;
  madhab: "shafi" | "hanafi";
  adjust: Partial<Adjustments>;
  /** zona IANA lokasi, mis. "Asia/Jakarta" (bukan zona perangkat) */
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
  return validTz(tz);
}

/**
 * Pengingat yang jatuh tempo pada `now`: waktu kirim sudah lewat, belum lebih dari `graceMs`,
 * dan lebih baru dari pengiriman terakhir. Dipanggil berkala oleh cron (mis. tiap 5 menit).
 */
export function dueReminder(p: ReminderPrefs, now: Date, lastSentAt: Date | null, graceMs = 10 * 60_000): DueReminder | null {
  const today = localDate(p.tz, now);
  let best: { key: PrayerKey; prayerAt: Date; fireAt: Date } | null = null;
  for (const offset of [-1, 0, 1]) {
    const s = scheduleOn(addDays(today, offset), p);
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
    body: `${name} pukul ${clockTime(p.tz, best.prayerAt)} · ${p.label}`,
  };
}

/**
 * Pengingat berikutnya untuk notifikasi lokal (aplikasi terbuka).
 * `lastPrayerAt` = waktu salat yang terakhir sudah diingatkan, agar satu waktu salat
 * tidak diingatkan berulang kali. Waktu kirim tidak pernah sebelum `now`.
 */
export function nextLocalReminder(
  o: PrayerOptions,
  now: Date,
  beforeMin: number,
  lastPrayerAt: number | null,
): { key: PrayerKey; prayerAt: Date; fireAt: Date; date: string } {
  let probe = now;
  for (let i = 0; i < 6; i++) {
    const n = nextPrayer(probe, o);
    if (lastPrayerAt !== null && n.at.getTime() <= lastPrayerAt) {
      probe = new Date(n.at.getTime() + 1000);
      continue;
    }
    const fireAt = new Date(Math.max(now.getTime(), n.at.getTime() - beforeMin * 60_000));
    return { key: n.key, prayerAt: n.at, fireAt, date: n.date };
  }
  throw new Error("Jadwal pengingat tidak ditemukan.");
}
