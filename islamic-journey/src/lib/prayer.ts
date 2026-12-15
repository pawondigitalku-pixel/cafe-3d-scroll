import { CalculationMethod, CalculationParameters, Coordinates, Madhab, PrayerTimes, Qibla } from "adhan";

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
  method: MethodId;
  madhab: "shafi" | "hanafi";
  adjust?: Partial<Adjustments>;
}

export type DaySchedule = Record<PrayerKey, Date>;

export function scheduleFor(date: Date, o: PrayerOptions): DaySchedule {
  const p = params(o.method);
  p.madhab = o.madhab === "hanafi" ? Madhab.Hanafi : Madhab.Shafi;
  p.adjustments = { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0, ...(o.adjust ?? {}) };
  const t = new PrayerTimes(new Coordinates(o.lat, o.lng), date, p);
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

/** Salat wajib berikutnya setelah `now` (bisa Subuh esok hari). */
export function nextPrayer(now: Date, o: PrayerOptions): { key: PrayerKey; at: Date } {
  const today = scheduleFor(now, o);
  for (const k of FARDH) if (today[k] > now) return { key: k, at: today[k] };
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return { key: "fajr", at: scheduleFor(tomorrow, o).fajr };
}

/** Salat wajib yang waktunya sedang berjalan, atau null (mis. antara terbit dan Zuhur). */
export function currentPrayer(now: Date, o: PrayerOptions): PrayerKey | null {
  const s = scheduleFor(now, o);
  if (now < s.fajr) return "isha";
  if (now < s.sunrise) return "fajr";
  if (now < s.dhuhr) return null;
  if (now < s.asr) return "dhuhr";
  if (now < s.maghrib) return "asr";
  if (now < s.isha) return "maghrib";
  return "isha";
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

export function formatTime(d: Date): string {
  return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false }).replace(".", ":");
}

export function formatCountdown(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}
