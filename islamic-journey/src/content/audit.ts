import type { AuditEntry, Bacaan, LicenseStatus, VerificationStatus } from "./types";

/**
 * Jejak audit bersama untuk konten doa/dzikir versi awal.
 * Entri hanya boleh ditambah, tidak dihapus.
 */
const CREATED: AuditEntry = {
  date: "2026-12-15",
  by: "audit-sistem",
  action: "created",
  note: "Teks Arab, transliterasi, dan terjemahan diketik oleh AI saat pembuatan aplikasi, tidak disalin dari edisi digital yang sahih.",
};

const AUDITED: AuditEntry = {
  date: "2026-12-17",
  by: "audit-sistem",
  action: "audited",
  note: "Disembunyikan dari pengguna sampai diverifikasi peninjau. Teks asli disimpan hanya sebagai jejak audit, bukan untuk ditampilkan.",
};

/** Pekerjaan yang wajib selesai sebelum bacaan bersumber hadis boleh terbit. */
export const HADITH_REQUIREMENTS = [
  "Cocokkan lafaz Arab huruf demi huruf dengan edisi sumber yang ditetapkan.",
  "Tetapkan edisi dan sistem penomoran hadis (sourceEdition).",
  "Cantumkan derajat hadis dan ulama yang menilainya.",
  "Periksa transliterasi dan terjemahan, termasuk izin pakainya.",
  "Konfirmasi jumlah pengulangan dari riwayat yang dirujuk.",
];

/** Pekerjaan untuk bacaan yang teks ayatnya diambil dari sumber Al-Qur'an. */
export const QURAN_REQUIREMENTS = [
  "Konfirmasi kesesuaian ayat dengan judul dan kegunaan bacaan.",
  "Konfirmasi klaim riwayat dan jumlah pengulangan pada rujukan (bila ada).",
];

const UNKNOWN_LICENSE = { status: "unknown" as LicenseStatus, note: "Edisi sumber belum ditentukan, sehingga izin pakai belum dapat diperiksa." };

type Draft = Omit<Bacaan, "kind" | "license" | "verification">;

/** Bacaan dengan lafaz dari riwayat hadis. `issues` berisi temuan audit yang spesifik. */
export function hadith(b: Draft & { sourceCollection: string; hadithNumber: string }, issues: string[] = []): Bacaan {
  return {
    ...b,
    kind: "hadith",
    license: UNKNOWN_LICENSE,
    verification: pending(issues, HADITH_REQUIREMENTS),
  };
}

/** Bacaan berupa ayat Al-Qur'an; teks diambil dari sumber Al-Qur'an, bukan dari berkas ini. */
export function quran(b: Draft & { quran: NonNullable<Bacaan["quran"]> }, issues: string[] = []): Bacaan {
  return {
    ...b,
    kind: "quran",
    license: { status: "unknown", note: "Mengikuti izin sumber Al-Qur'an yang dipakai aplikasi." },
    verification: pending(issues, QURAN_REQUIREMENTS),
  };
}

function pending(issues: string[], requirements: string[]) {
  const status: VerificationStatus = issues.length ? "revision_required" : "unverified";
  return { status, issues: [...issues, ...requirements], history: [CREATED, AUDITED] };
}
