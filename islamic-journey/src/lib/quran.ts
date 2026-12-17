/**
 * Data Al-Qur'an diambil apa adanya dari sumber (default API EQuran.id v2: teks Arab,
 * transliterasi, terjemahan Kemenag RI, tafsir Kemenag, audio). Aplikasi tidak pernah
 * membuat atau mengubah teks ayat.
 */
export interface SurahSummary {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  audioFull?: Record<string, string>;
}

export interface Ayah {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio?: Record<string, string>;
}

export interface SurahDetail extends SurahSummary {
  deskripsi?: string;
  ayat: Ayah[];
}

export interface TafsirDetail {
  nomor: number;
  namaLatin: string;
  tafsir: { ayat: number; teks: string }[];
}

export const QARI_NAMES: Record<string, string> = {
  "01": "Abdullah Al-Juhany",
  "02": "Abdul Muhsin Al-Qasim",
  "03": "Abdurrahman as-Sudais",
  "04": "Ibrahim Al-Dossari",
  "05": "Misyari Rasyid Al-Afasi",
  "06": "Yasser Al-Dosari",
};

export const TOTAL_AYAH = 6236;

async function get<T>(path: string, token?: string): Promise<T> {
  const res = await fetch(`/api/quran/${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw Object.assign(new Error(body.error ?? `Gagal memuat (${res.status})`), { status: res.status });
  }
  return res.json();
}

export const fetchSurahList = () => get<SurahSummary[]>("surat");
export const fetchSurah = (n: number) => get<SurahDetail>(`surat/${n}`);
export const fetchTafsir = (n: number, token: string) => get<TafsirDetail>(`tafsir/${n}`, token);

/** Ayat pilihan untuk widget Beranda. Hanya rujukan; teks diambil dari sumber. */
export const AYAT_PILIHAN: [number, number][] = [
  [2, 152], [2, 186], [2, 286], [3, 139], [3, 159], [13, 28], [14, 7], [20, 114],
  [29, 69], [39, 53], [40, 60], [49, 13], [65, 3], [94, 5], [94, 6], [3, 8], [25, 74],
];
