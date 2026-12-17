import type { AppData, DayRecord } from "./store";

export const FARDH_KEYS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;

export const SUNNAH = [
  { id: "rawatib", label: "Rawatib" },
  { id: "dhuha", label: "Duha" },
  { id: "tahajud", label: "Tahajud" },
  { id: "witir", label: "Witir" },
] as const;

export function keyOf(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** `n` hari terakhir sampai `end` (inklusif), urut dari yang terlama. */
export function lastDays(end: Date, n: number): Date[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - (n - 1 - i));
    return d;
  });
}

export interface DayScore {
  key: string;
  fardh: number; // 0–5
  sunnah: number;
  tilawah: number; // ayat
  dzikir: boolean;
  sedekah: boolean;
  puasa: boolean;
}

export function dayScore(data: Pick<AppData, "tracker" | "quran">, key: string): DayScore {
  const r: Partial<DayRecord> = data.tracker[key] ?? {};
  return {
    key,
    fardh: FARDH_KEYS.filter((k) => r.fardh?.[k]).length,
    sunnah: Object.values(r.sunnah ?? {}).filter(Boolean).length,
    tilawah: (r.tilawah ?? 0) + (data.quran.readLog[key] ?? 0),
    dzikir: Boolean(r.dzikir),
    sedekah: Boolean(r.sedekah),
    puasa: Boolean(r.puasa),
  };
}

export interface Summary {
  days: number;
  fardhRate: number; // 0–1
  fullFardhDays: number;
  sunnah: number;
  tilawah: number;
  dzikirDays: number;
  sedekahDays: number;
  puasaDays: number;
  /**
   * Hari berturut-turut dengan 5 salat wajib tercatat, berakhir di hari terakhir rentang.
   * Hari terakhir (hari ini) yang belum lengkap tidak memutus hitungan karena masih berjalan.
   */
  streak: number;
}

export function summarize(scores: DayScore[]): Summary {
  let streak = 0;
  let i = scores.length - 1;
  if (i >= 0 && scores[i].fardh < 5) i--;
  for (; i >= 0 && scores[i].fardh === 5; i--) streak++;
  const fardh = scores.reduce((a, s) => a + s.fardh, 0);
  return {
    days: scores.length,
    fardhRate: scores.length ? fardh / (scores.length * 5) : 0,
    fullFardhDays: scores.filter((s) => s.fardh === 5).length,
    sunnah: scores.reduce((a, s) => a + s.sunnah, 0),
    tilawah: scores.reduce((a, s) => a + s.tilawah, 0),
    dzikirDays: scores.filter((s) => s.dzikir).length,
    sedekahDays: scores.filter((s) => s.sedekah).length,
    puasaDays: scores.filter((s) => s.puasa).length,
    streak,
  };
}
