/**
 * Fitur berbayar. Ubah di sini untuk mengatur apa yang terkunci tanpa lisensi.
 * Penguncian di browser hanya untuk pengalaman pengguna; data dan konten berbayar
 * (tafsir, sinkronisasi) juga dijaga di server — lihat src/lib/server/entitlement.ts.
 */
export const PREMIUM = {
  tafsir: "Tafsir ayat",
  audio: "Audio murottal",
  quranProgress: "Bookmark, target harian, dan progres khatam",
  tracker: "Ibadah tracker",
  ramadan: "Ramadan Center",
  journal: "Jurnal pribadi",
  sync: "Sinkronisasi dan cadangan cloud",
  push: "Pengingat salat saat aplikasi tertutup",
} as const;

export type PremiumFeature = keyof typeof PREMIUM;
