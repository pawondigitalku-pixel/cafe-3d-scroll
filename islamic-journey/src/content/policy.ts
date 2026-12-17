import type { Bacaan, Kategori } from "./types";

/**
 * Kebijakan verifikasi Islamic Journey untuk doa/dzikir.
 * Konten agama tidak pernah terbit otomatis: hanya peninjau manusia yang boleh
 * mengubah status menjadi "verified", dan semua syarat di bawah harus terpenuhi.
 */
export const PENDING_MESSAGE =
  "Konten sedang melalui proses pemeriksaan sumber dan referensi. Kami akan menampilkannya setelah proses verifikasi selesai.";

const PUBLISHABLE_LICENSE = new Set(["licensed", "public_domain"]);

/** Alasan bacaan belum boleh terbit; kosong berarti boleh tampil lengkap. */
export function publishBlockers(b: Bacaan): string[] {
  const v = b.verification;
  const out: string[] = [];
  if (v.status !== "verified") out.push(`status ${v.status}`);
  if (!v.reviewer || !v.reviewedAt) out.push("nama peninjau dan tanggal tinjauan belum diisi");
  if (v.issues.length) out.push(`${v.issues.length} masalah terbuka`);
  if (!v.history.some((h) => h.action === "verified" && h.by !== "audit-sistem")) out.push("belum ada entri verifikasi dari peninjau di jejak audit");
  if (!PUBLISHABLE_LICENSE.has(b.license.status)) out.push(`izin ${b.license.status}`);
  if (!b.referenceText.trim()) out.push("rujukan kosong");
  if (b.kind === "quran") {
    if (!b.quran) out.push("rujukan ayat kosong");
  } else {
    if (!b.arabic) out.push("teks Arab kosong");
    if (!b.sourceCollection || !b.sourceEdition) out.push("koleksi atau edisi sumber belum diisi");
    if (b.kind === "hadith") {
      if (!b.hadithNumber) out.push("nomor hadis belum diisi");
      if (!b.hadithGrading || !b.gradingScholar) out.push("derajat hadis dan penilainya belum diisi");
    }
  }
  return out;
}

/**
 * Cara bacaan ditampilkan:
 * - "full": semua teks dan metadata.
 * - "quran-only": hanya ayat dari sumber Al-Qur'an; klaim riwayat, jumlah pengulangan,
 *   dan catatan yang belum diverifikasi disembunyikan.
 * - "hidden": tidak ditampilkan sama sekali.
 */
export type Display = "full" | "quran-only" | "hidden";

export function displayOf(b: Bacaan): Display {
  if (publishBlockers(b).length === 0) return "full";
  if (b.kind === "quran" && b.quran) return "quran-only";
  return "hidden";
}

/**
 * Bentuk bacaan yang boleh dikirim ke browser. Disusun di server agar teks dan klaim
 * yang belum terverifikasi tidak ikut masuk ke bundle atau HTML.
 */
export interface PublicBacaan {
  id: string;
  title: string;
  display: "full" | "quran-only";
  quran?: Bacaan["quran"];
  arabic?: string;
  transliteration?: string;
  translation?: string;
  referenceText?: string;
  repetitionCount?: number;
  note?: string;
}

export interface PublicKategori {
  id: string;
  title: string;
  items: PublicBacaan[];
  /** Jumlah bacaan dalam kategori yang disembunyikan. */
  hidden: number;
  total: number;
}

export function toPublic(b: Bacaan): PublicBacaan | null {
  const display = displayOf(b);
  if (display === "hidden") return null;
  if (display === "quran-only") return { id: b.id, title: b.title, display, quran: b.quran };
  const { id, title, quran, arabic, transliteration, translation, referenceText, repetitionCount, note } = b;
  return { id, title, display, quran, arabic, transliteration, translation, referenceText, repetitionCount, note };
}

export function publicKategori(k: Kategori): PublicKategori {
  const items = k.items.map(toPublic).filter((b): b is PublicBacaan => b !== null);
  return { id: k.id, title: k.title, items, hidden: k.items.length - items.length, total: k.items.length };
}

/** Rekap untuk laporan dan tes. Rekaman yang dipakai ulang di beberapa kategori dihitung sekali. */
export function contentSummary(groups: Kategori[][]) {
  const seen = new Set<Bacaan>();
  for (const g of groups) for (const k of g) for (const b of k.items) seen.add(b);
  const all = [...seen];
  const count = (f: (b: Bacaan) => boolean) => all.filter(f).length;
  return {
    total: all.length,
    hidden: count((b) => displayOf(b) === "hidden"),
    quranOnly: count((b) => displayOf(b) === "quran-only"),
    full: count((b) => displayOf(b) === "full"),
    unverified: count((b) => b.verification.status === "unverified"),
    revisionRequired: count((b) => b.verification.status === "revision_required"),
  };
}
