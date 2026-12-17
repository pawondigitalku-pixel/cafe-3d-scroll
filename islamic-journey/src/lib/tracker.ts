import { prayerDateForMark, scheduleOn, type PrayerOptions } from "./prayer.ts";
import type { DayRecord, FardhKey } from "./store";
import type { LocalDate } from "./zoned.ts";

const blank = (): DayRecord => ({ fardh: {}, sunnah: {}, tilawah: 0, dzikir: false, sedekah: false, puasa: false });

/**
 * Status salat wajib `k` yang ditampilkan pada tampilan tanggal `viewDate`.
 * Antara tengah malam dan Subuh, petak Isya pada "hari ini" menunjukkan Isya jadwal kemarin.
 */
export function fardhState(
  tracker: Record<string, DayRecord>,
  k: FardhKey,
  viewDate: LocalDate,
  now: Date,
  o: PrayerOptions | null,
): { date: LocalDate; done: boolean } {
  const date = prayerDateForMark(k, viewDate, now, o);
  return { date, done: Boolean(tracker[date]?.fardh[k]) };
}

/**
 * Menandai atau membatalkan salat wajib. Catatan disimpan di `tracker[prayer_date]`, dengan
 * `prayer_date` = tanggal jadwal salat di lokasi (bukan tanggal saat tombol ditekan), beserta
 * waktu jadwal, waktu ditandai, dan zona lokasi. Hanya tanggal itu yang diubah.
 */
export function setFardh(
  tracker: Record<string, DayRecord>,
  k: FardhKey,
  viewDate: LocalDate,
  now: Date,
  o: PrayerOptions | null,
  value: boolean,
  fallbackTz: string,
): LocalDate {
  const date = prayerDateForMark(k, viewDate, now, o);
  const r: DayRecord = { ...blank(), ...tracker[date] };
  r.fardh = { ...r.fardh, [k]: value };
  const log = { ...(r.fardhLog ?? {}) };
  if (value) {
    log[k] = {
      ...(o ? { prayerTime: scheduleOn(date, o)[k].toISOString() } : {}),
      completedAt: now.toISOString(),
      tz: o?.tz ?? fallbackTz,
    };
  } else delete log[k];
  if (Object.keys(log).length) r.fardhLog = log;
  else delete r.fardhLog;
  tracker[date] = r;
  return date;
}
