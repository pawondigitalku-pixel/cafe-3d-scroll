/**
 * Semua konten situs BotolKopiku ada di sini.
 * Ubah teks, harga, alamat, dan jam buka cukup dari file ini.
 * (Section lain menyusul: Cerita Kami, Varian Rasa, Cara Seduh,
 *  Testimoni, Lokasi & Pesan, Footer.)
 */

export const brand = {
  name: "BotolKopiku",
  tagline: "Kopi susu botolan lokal",
  city: "Jakarta",
} as const;

export const hero = {
  edition: "Edisi No. 01",
  established: "Est. 2026",
  kicker: ["Kopi susu botolan", "Diseduh kecil-kecilan"],
  titleLines: ["Kopi yang", "Pelan-Pelan"],
  lede: "Diseduh dingin semalaman, dibotolkan pagi hari, untuk diminum tanpa terburu-buru.",
  cta: { label: "Lihat Varian", href: "#varian" },
  image: {
    // Ganti dengan foto botol asli, mis. "/images/botol-hero.jpg"
    src: null as string | null,
    alt: "Botol kopi susu BotolKopiku di atas meja kayu",
    caption: "Pada sampul: Kopi Susu Aren, 250 ml.",
  },
  notes: [
    { label: "Seduh dingin", value: "12 jam" },
    { label: "Isi", value: "250 ml" },
    { label: "Tanpa", value: "pengawet" },
  ],
} as const;
