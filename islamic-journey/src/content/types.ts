export interface QuranRef {
  surah: number;
  from: number;
  to: number;
}

/** Satu bacaan. Bila `quran` diisi, teks diambil dari sumber Al-Qur'an, bukan ditulis di sini. */
export interface Bacaan {
  id: string;
  title: string;
  arab?: string;
  latin?: string;
  arti?: string;
  quran?: QuranRef;
  count?: number;
  ref: string;
  note?: string;
}

export interface Kategori {
  id: string;
  title: string;
  items: Bacaan[];
}

/**
 * Status tinjauan konten. Wajib diubah menjadi "terverifikasi" oleh peninjau
 * (ustadz/lembaga) setelah setiap teks Arab, latin, terjemahan, dan rujukan dicek.
 */
export const CONTENT_REVIEW = {
  status: "perlu-verifikasi" as "perlu-verifikasi" | "terverifikasi",
  reviewer: "",
  date: "",
};
