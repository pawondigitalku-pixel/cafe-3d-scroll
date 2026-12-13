/** Bentuk data kontak + validasi. Aman dipakai di server dan client. */

export type ContactSettings = {
  /** Nomor WhatsApp format internasional tanpa +, mis. 6281234567890. Kosong = tombol WA disembunyikan. */
  whatsappNumber: string;
  /** Pesan pembuka otomatis saat tombol WhatsApp diklik. */
  whatsappMessage: string;
  /** Username Instagram tanpa @. Kosong = disembunyikan. */
  instagramBotolkopiku: string;
  instagramNgurmaa: string;
};

export const LIMITS = { message: 300 };

/** "0812-3456-7890" / "+62 812..." → "628123456789". */
export function normalizeWhatsapp(raw: string): string {
  let n = raw.replace(/[^\d]/g, "");
  if (n.startsWith("0")) n = "62" + n.slice(1);
  return n;
}

/** "@akun", "instagram.com/akun/" → "akun". */
export function normalizeInstagram(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "");
}

export type FieldErrors = Partial<Record<keyof ContactSettings, string>>;

export function validateContact(input: ContactSettings): FieldErrors {
  const e: FieldErrors = {};
  if (input.whatsappNumber && !/^\d{9,15}$/.test(input.whatsappNumber)) {
    e.whatsappNumber = "Nomor tidak valid. Contoh: 0812 3456 7890 atau 6281234567890.";
  }
  if (input.whatsappMessage.length > LIMITS.message) {
    e.whatsappMessage = `Maksimal ${LIMITS.message} karakter.`;
  }
  for (const k of ["instagramBotolkopiku", "instagramNgurmaa"] as const) {
    if (input[k] && !/^[A-Za-z0-9._]{1,30}$/.test(input[k])) {
      e[k] = "Username hanya boleh huruf, angka, titik, dan garis bawah (maks. 30).";
    }
  }
  return e;
}

export const whatsappUrl = (s: ContactSettings, message = s.whatsappMessage) =>
  s.whatsappNumber ? `https://wa.me/${s.whatsappNumber}?text=${encodeURIComponent(message)}` : null;

export const instagramDmUrl = (handle: string) => (handle ? `https://ig.me/m/${handle}` : null);
export const instagramProfileUrl = (handle: string) => (handle ? `https://www.instagram.com/${handle}/` : null);
