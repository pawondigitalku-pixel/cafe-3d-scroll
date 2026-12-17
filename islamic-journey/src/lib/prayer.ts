import { CalculationMethod, CalculationParameters, Coordinates, Madhab, PrayerTimes, Qibla } from "adhan";
import { addDays, calendarNoon, clockTime, localDate, type LocalDate } from "./zoned.ts";

export type MethodId = "kemenag" | "mwl" | "ummalqura" | "egyptian" | "singapore" | "karachi";
export type PrayerKey = "imsak" | "fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha";
export type Adjustments = Record<"fajr" | "dhuhr" | "asr" | "maghrib" | "isha", number>;

export const METHODS: Record<MethodId, { label: string; detail: string }> = {
  kemenag: {
    label: "Kemenag RI",
    detail: "Subuh 20°, Isya 18°, ditambah ihtiyat 2 menit. Mendekati jadwal resmi Kemenag; selisih 1–3 menit bisa terjadi karena pembulatan dan ketinggian lokasi.",
  },
  singapore: { label: "MUIS (Singapura)", detail: "Subuh 20°, Isya 18°, tanpa ihtiyat." },
  mwl: { label: "Muslim World League", detail: "Subuh 18°, Isya 17°. Umum dipakai di Eropa dan sebagian Asia." },
  ummalqura: { label: "Umm al-Qura (Makkah)", detail: "Subuh 18,5°, Isya 90 menit setelah Magrib." },
  egyptian: { label: "Egyptian General Authority", detail: "Subuh 19,5°, Isya 17,5°." },
  karachi: { label: "Univ. Islamic Sciences, Karachi", detail: "Subuh 18°, Isya 18°." },
};

export const PRAYER_LABEL: Record<PrayerKey, string> = {
  imsak: "Imsak",
  fajr: "Subuh",
  sunrise: "Terbit",
  dhuhr: "Zuhur",
  asr: "Asar",
  maghrib: "Magrib",
  isha: "Isya",
};

/** Lima salat wajib, urut waktu. */
export const FARDH: PrayerKey[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

function params(method: MethodId): CalculationParameters {
  switch (method) {
    case "kemenag": {
      const p = new CalculationParameters("Other", 20, 18);
      p.methodAdjustments = { fajr: 2, sunrise: -2, dhuhr: 2, asr: 2, maghrib: 2, isha: 2 };
      return p;
    }
    case "singapore":
      return CalculationMethod.Singapore();
    case "mwl":
      return CalculationMethod.MuslimWorldLeague();
    case "ummalqura":
      return CalculationMethod.UmmAlQura();
    case "egyptian":
      return CalculationMethod.Egyptian();
    case "karachi":
      return CalculationMethod.Karachi();
  }
}

export interface PrayerOptions {
  lat: number;
  lng: number;
  /** Zona IANA lokasi. Menentukan tanggal jadwal dan jam yang ditampilkan. */
  tz: string;
  method: MethodId;
  madhab: "shafi" | "hanafi";
  adjust?: Partial<Adjustments>;
}

export type DaySchedule = Record<PrayerKey, Date>;

/**
 * Jadwal untuk tanggal kalender `date` di lokasi. Hasilnya instan UTC.
 * adhan membaca komponen tanggal lokal dari Date, maka tanggal diberikan sebagai siang hari
 * tanggal itu agar terbaca sama di zona perangkat mana pun.
 */
export function scheduleOn(date: LocalDate, o: PrayerOptions): DaySchedule {
  const p = params(o.method);
  p.madhab = o.madhab === "hanafi" ? Madhab.Hanafi : Madhab.Shafi;
  p.adjustments = { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, ...(o.adjust ?? {}) };
  const t = new PrayerTimes(new Coordinates(o.lat, o.lng), calendarNoon(date), p);
  return {
    imsak: new Date(t.fajr.getTime() - 10 * 60_000),
    fajr: t.fajr,
    sunrise: t.sunrise,
    dhuhr: t.dhuhr,
    asr: t.asr,
    maghrib: t.maghrib,
    isha: t.isha,
  };
}

/** Tanggal kalender lokasi pada instan `now`. */
export const locationDate = (now: Date, o: Pick<PrayerOptions, "tz">): LocalDate => localDate(o.tz, now);

/** Jadwal hari ini menurut tanggal di lokasi (bukan tanggal perangkat). */
export function scheduleFor(now: Date, o: PrayerOptions): DaySchedule {
  return scheduleOn(locationDate(now, o), o);
}

/** Salat wajib berikutnya setelah `now` (bisa Subuh esok hari), beserta tanggal jadwalnya. */
export function nextPrayer(now: Date, o: PrayerOptions): { key: PrayerKey; at: Date; date: LocalDate } {
  const date = locationDate(now, o);
  const today = scheduleOn(date, o);
  for (const k of FARDH) if (today[k] > now) return { key: k, at: today[k], date };
  const tomorrow = addDays(date, 1);
  return { key: "fajr", at: scheduleOn(tomorrow, o).fajr, date: tomorrow };
}

/**
 * Salat wajib yang waktunya sedang berjalan beserta tanggal jadwalnya, atau null
 * (antara terbit dan Zuhur). Antara tengah malam dan Subuh, yang berjalan adalah
 * Isya milik jadwal tanggal sebelumnya.
 */
export function currentPrayer(now: Date, o: PrayerOptions): { key: PrayerKey; date: LocalDate } | null {
  const date = locationDate(now, o);
  const s = scheduleOn(date, o);
  if (now < s.fajr) return { key: "isha", date: addDays(date, -1) };
  if (now < s.sunrise) return { key: "fajr", date };
  if (now < s.dhuhr) return null;
  if (now < s.asr) return { key: "dhuhr", date };
  if (now < s.maghrib) return { key: "asr", date };
  if (now < s.isha) return { key: "maghrib", date };
  return { key: "isha", date };
}

/**
 * Tanggal jadwal yang dicatat saat pengguna menandai salat `key` pada tampilan tanggal `viewDate`.
 * Pengecualian satu-satunya: pada tampilan "hari ini" sebelum Subuh, Isya yang ditandai
 * adalah Isya jadwal kemarin yang masih berlangsung, bukan Isya hari ini yang belum masuk.
 */
export function prayerDateForMark(key: PrayerKey, viewDate: LocalDate, now: Date, o: PrayerOptions | null): LocalDate {
  if (!o || key !== "isha" || viewDate !== locationDate(now, o)) return viewDate;
  return now < scheduleOn(viewDate, o).fajr ? addDays(viewDate, -1) : viewDate;
}

export function qiblaBearing(lat: number, lng: number): number {
  return Qibla(new Coordinates(lat, lng));
}

/** Jarak lingkaran besar ke Ka'bah, km. */
export function distanceToKaaba(lat: number, lng: number): number {
  const K = { lat: 21.4225, lng: 39.8262 };
  const r = (d: number) => (d * Math.PI) / 180;
  const a =
    Math.sin(r(K.lat - lat) / 2) ** 2 +
    Math.cos(r(lat)) * Math.cos(r(K.lat)) * Math.sin(r(K.lng - lng) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Jam salat di zona lokasi, bukan zona perangkat. */
export function formatTime(d: Date, tz: string): string {
  return clockTime(tz, d);
}

export function formatCountdown(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}
