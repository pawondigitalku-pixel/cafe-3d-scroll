export interface QuranRef {
  surah: number;
  from: number;
  to: number;
}

/**
 * Asal bacaan. Tidak semua doa adalah hadis:
 * - "quran": teks ayat diambil dari sumber Al-Qur'an, tidak disimpan di sini.
 * - "hadith": lafaz berasal dari riwayat hadis dan harus merujuk edisi kitab tertentu.
 * - "other": doa/atsar lain yang sumbernya masih perlu diperiksa.
 */
export type SourceKind = "quran" | "hadith" | "other";

/**
 * - "unverified": belum dicocokkan dengan edisi sumber.
 * - "revision_required": audit menemukan masalah yang harus dibereskan peninjau.
 * - "verified": sudah dicocokkan peninjau; hanya status ini yang boleh tampil.
 */
export type VerificationStatus = "unverified" | "revision_required" | "verified";

/** Status izin pakai teks Arab, transliterasi, dan terjemahan dari edisi sumbernya. */
export type LicenseStatus = "unknown" | "permission_required" | "licensed" | "public_domain";

/** Satu entri jejak audit. Entri lama tidak pernah dihapus; tambahkan entri baru. */
export interface AuditEntry {
  date: string; // YYYY-MM-DD
  by: string; // nama peninjau atau "audit-sistem"
  action: "created" | "audited" | "revised" | "verified" | "rejected";
  note: string;
}

export interface Verification {
  status: VerificationStatus;
  reviewer?: string;
  reviewedAt?: string;
  /** Masalah yang masih terbuka dan harus diselesaikan sebelum terbit. */
  issues: string[];
  history: AuditEntry[];
}

/** Satu bacaan beserta metadata sumber. Bila `quran` diisi, teks diambil dari sumber Al-Qur'an. */
export interface Bacaan {
  id: string;
  title: string;
  kind: SourceKind;
  quran?: QuranRef;
  arabic?: string;
  transliteration?: string;
  translation?: string;
  /** Rujukan seperti tertulis saat konten dibuat; disimpan apa adanya sebagai jejak audit. */
  referenceText: string;
  /** Kitab sumber, mis. "Shahih al-Bukhari". */
  sourceCollection?: string;
  /** Kitab/bab di dalam koleksi. */
  bookReference?: string;
  /** Nomor hadis (atau rujukan sumber lain) menurut `sourceEdition`. */
  hadithNumber?: string;
  hadithGrading?: string;
  gradingScholar?: string;
  repetitionCount?: number;
  /** Edisi/penomoran yang dipakai, mis. penerbit dan tahun. Wajib untuk hadis. */
  sourceEdition?: string;
  license: { status: LicenseStatus; holder?: string; note?: string };
  verification: Verification;
  note?: string;
}

export interface Kategori {
  id: string;
  title: string;
  items: Bacaan[];
}
