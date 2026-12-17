export const HIJRI_MONTHS = [
  "Muharram", "Safar", "Rabiul Awal", "Rabiul Akhir", "Jumadil Awal", "Jumadil Akhir",
  "Rajab", "Syakban", "Ramadan", "Syawal", "Zulkaidah", "Zulhijah",
];

export interface HijriDate {
  day: number;
  month: number; // 1–12
  year: number;
}

const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Tanggal Hijriah menurut kalender Umm al-Qura, digeser `offsetDays`.
 * Penetapan awal bulan di Indonesia (sidang isbat) bisa berbeda 1 hari: pengguna mengatur offset di Pengaturan.
 */
export function toHijri(date: Date, offsetDays = 0): HijriDate {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate() + offsetDays, 12));
  const parts = fmt.formatToParts(d);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return { day: get("day"), month: get("month"), year: get("year") };
}

export function formatHijri(h: HijriDate): string {
  return `${h.day} ${HIJRI_MONTHS[h.month - 1]} ${h.year} H`;
}

export function formatGregorian(d: Date): string {
  return d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

/** Semua tanggal Masehi pada bulan Hijriah tertentu (dipakai kalender Ramadan). */
export function gregorianDaysOfHijriMonth(year: number, month: number, offsetDays = 0, around = new Date()): Date[] {
  const days: Date[] = [];
  const start = new Date(around);
  start.setDate(start.getDate() - 400);
  for (let i = 0; i < 800; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const h = toHijri(d, offsetDays);
    if (h.year === year && h.month === month) days.push(d);
    else if (days.length) break;
  }
  return days;
}

export function dateKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
