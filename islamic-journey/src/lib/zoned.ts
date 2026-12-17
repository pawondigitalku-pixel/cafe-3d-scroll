import { formatInTimeZone } from "date-fns-tz";

/**
 * Waktu berbasis zona IANA lokasi, bukan zona perangkat.
 *
 * Aturan:
 * - Sebuah instan (Date) selalu UTC. Tanggal/jam lokal hanya didapat lewat `tz` eksplisit.
 * - Tanggal kalender disimpan sebagai string "YYYY-MM-DD" (LocalDate), tanpa jam dan tanpa zona,
 *   supaya tidak ada pergeseran saat dibaca di perangkat dengan zona lain.
 */
export type LocalDate = string;

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isValidTimeZone(tz: unknown): tz is string {
  if (typeof tz !== "string" || !tz) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Zona perangkat. Hanya dipakai sebagai cadangan, bukan sumber utama jadwal. */
export function deviceTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}

/** Tanggal kalender di zona `tz` pada instan `at`. */
export function localDate(tz: string, at: Date): LocalDate {
  return formatInTimeZone(at, tz, "yyyy-MM-dd");
}

/** Jam:menit (24 jam) di zona `tz`. */
export function clockTime(tz: string, at: Date): string {
  return formatInTimeZone(at, tz, "HH:mm");
}

/** Jam (0–23) di zona `tz`. */
export function hourIn(tz: string, at: Date): number {
  return Number(formatInTimeZone(at, tz, "H"));
}

/** Selisih zona terhadap UTC dalam menit pada instan `at`, mis. 420 untuk WIB. */
export function offsetMinutes(tz: string, at: Date): number {
  const s = formatInTimeZone(at, tz, "xxx"); // +07:00
  const sign = s.startsWith("-") ? -1 : 1;
  const [h, m] = s.slice(1).split(":").map(Number);
  return sign * (h * 60 + m);
}

export function parseLocalDate(d: LocalDate): [number, number, number] {
  const m = DATE_RE.exec(d);
  if (!m) throw new Error(`Tanggal tidak valid: ${d}`);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

/** Aritmetika kalender murni (tidak dipengaruhi zona atau DST). */
export function addDays(d: LocalDate, n: number): LocalDate {
  const [y, m, day] = parseLocalDate(d);
  return new Date(Date.UTC(y, m - 1, day + n)).toISOString().slice(0, 10);
}

/** 0 = Minggu … 6 = Sabtu. */
export function weekday(d: LocalDate): number {
  const [y, m, day] = parseLocalDate(d);
  return new Date(Date.UTC(y, m - 1, day)).getUTCDay();
}

/** `n` tanggal terakhir sampai `end` (inklusif), urut dari yang terlama. */
export function lastLocalDates(end: LocalDate, n: number): LocalDate[] {
  return Array.from({ length: n }, (_, i) => addDays(end, i - (n - 1)));
}

/**
 * Date pada pukul 12:00 waktu perangkat untuk tanggal kalender `d`.
 * Hanya untuk API yang membaca komponen tanggal lokal (adhan, Intl tanpa timeZone),
 * agar tanggal kalender terbaca sama di zona perangkat mana pun.
 */
export function calendarNoon(d: LocalDate): Date {
  const [y, m, day] = parseLocalDate(d);
  return new Date(y, m - 1, day, 12);
}

const ID_ZONES: Record<number, string> = { 420: "WIB", 480: "WITA", 540: "WIT" };

/** Label zona yang mudah dibaca: WIB/WITA/WIT untuk Indonesia, selain itu "UTC+3" dsb. */
export function zoneLabel(tz: string, at: Date): string {
  const off = offsetMinutes(tz, at);
  if (tz.startsWith("Asia/") && ["Asia/Jakarta", "Asia/Pontianak", "Asia/Makassar", "Asia/Jayapura"].includes(tz) && ID_ZONES[off]) return ID_ZONES[off];
  const h = Math.trunc(Math.abs(off) / 60);
  const m = Math.abs(off) % 60;
  return `UTC${off < 0 ? "−" : "+"}${h}${m ? `:${String(m).padStart(2, "0")}` : ""}`;
}
