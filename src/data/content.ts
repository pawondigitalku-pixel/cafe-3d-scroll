/**
 * BotolKopiku — semua konten situs ada di file ini.
 * Ubah harga, teks, foto, dan kontak cukup dari sini.
 *
 * Sumber: price list resmi, label botol, dan aset dari pemilik brand.
 *
 * Masih perlu diisi (ditandai TODO):
 * - file logo (brand.logo.src)
 * - nomor WhatsApp (brand.whatsapp.number)
 * - foto tiap botol (variant.image) — selama null, kartu memakai ilustrasi botol
 * - cek 2 tagline yang ditandai "perlu cek label"
 */

export type Variant = {
  id: string;
  name: string;
  category: "coffee" | "non-coffee";
  /** Tagline persis dari label botol. null = tidak ditampilkan. */
  tagline: string | null;
  /** Deskripsi dari price list. */
  description: string;
  /** Warna aksen dari price list (garis & judul varian). */
  accent: string;
  /** Warna isi botol untuk ilustrasi placeholder. */
  liquid: string;
  /** Harga Rupiah: [150 ml, 250 ml, 1000 ml]. */
  prices: [number, number, number];
  /** Foto botol tunggal, mis. "/images/variants/americano.png". */
  image: string | null;
};

export const brand = {
  name: "BotolKopiku",
  tagline: "Racikan segar, tiap hari. Kopi enak, mood naik.",
  // TODO: taruh file logo di /public/images/logo.png lalu isi src di bawah.
  logo: { src: null as string | null, alt: "Logo BotolKopiku", width: 160, height: 80 },
  mainSize: "250 ml",
  instagram: { handle: "@botolkopiku_", url: "https://www.instagram.com/botolkopiku_/" },
  partner: {
    name: "Ngurmaa",
    handle: "@ngurmaa.id",
    url: "https://www.instagram.com/ngurmaa.id/",
  },
  whatsapp: {
    // TODO: nomor format internasional tanpa + atau spasi, mis. "6281234567890"
    number: null as string | null,
    message: "Halo BotolKopiku! Saya mau pesan:",
  },
};

export const sizes = ["150 ml", "250 ml", "1000 ml"] as const;

export const nav = [
  { label: "Varian", href: "#varian" },
  { label: "Dibuat Fresh", href: "#fresh" },
  { label: "Asli di Tangan", href: "#asli" },
  { label: "Cara Pesan", href: "#pesan" },
];

export const variants: Variant[] = [
  {
    id: "kopi-susu-gula-aren",
    name: "Kopi Susu Gula Aren",
    category: "coffee",
    tagline: "Santai Dulu, Sruput Dulu",
    description: "Racikan legendaris, manis karamel gula aren",
    accent: "#C8202A",
    liquid: "#CDAA85",
    prices: [13000, 20000, 69000],
    image: null,
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    category: "coffee",
    tagline: "Smooth, Sweet, Repeat",
    description: "Lapisan espresso, susu, dan karamel manis",
    accent: "#E07A2E",
    liquid: "#D7B48C",
    prices: [14000, 21000, 73000],
    image: null,
  },
  {
    id: "butterscotch-latte",
    name: "Butterscotch Latte",
    category: "coffee",
    tagline: "Creamy Banget, Happy Terus",
    description: "Espresso lembut dengan sentuhan butterscotch hangat",
    accent: "#E3A12A",
    liquid: "#DABD98",
    prices: [14000, 21000, 73000],
    image: null,
  },
  {
    id: "chocolate-signature",
    name: "Chocolate Signature",
    category: "non-coffee",
    // TODO: perlu cek label — terbaca samar di foto.
    tagline: "Manisnya Bikin Senyum",
    description: "Cokelat pekat dan creamy, favorit sepanjang masa",
    accent: "#5A3524",
    liquid: "#6E4A3A",
    prices: [14500, 22000, 82000],
    image: null,
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "non-coffee",
    tagline: "Green Flag Dalam Setiap Tegukan",
    description: "Matcha premium, lembut dengan rasa earthy khas",
    accent: "#5E8A2E",
    liquid: "#B6C487",
    prices: [14500, 22000, 82000],
    image: null,
  },
  {
    id: "roasted-oolong-milk-tea",
    name: "Roasted Oolong Milk Tea",
    category: "non-coffee",
    // TODO: perlu cek label — terbaca samar ("…Tegukan, Langsung Ketagihan").
    tagline: null,
    description: "Teh oolong panggang, creamy milk tea",
    accent: "#B8642F",
    liquid: "#D3B08A",
    prices: [12000, 18000, 61000],
    image: null,
  },
  {
    id: "americano",
    name: "Americano",
    category: "coffee",
    tagline: "Bangun, Fokus, Gas",
    description: "Espresso murni, air panas, tanpa basa-basi",
    accent: "#1E1A17",
    liquid: "#1E1A17",
    prices: [9000, 14000, 45000],
    image: null,
  },
];

/** Varian kolaborasi — tampil sebagai kartu ke-8, bukan bagian dari 7 rasa utama. */
export const partnerVariant = {
  name: "Susu Kurma Premium",
  by: "Ngurmaa",
  description: "Susu segar dengan sari kurma pilihan, manis alami",
  accent: "#8E2B1E",
  prices: [11000, 17000, 57000] as [number, number, number],
};

export const benefits = ["Bahan Premium", "Tanpa Pengawet", "Segar Setiap Hari", "Cocok Segala Aktivitas"];

export const orderNote = "Ukuran 150 ml wajib PO dan ada minimal pembelian.";

export const hero = {
  eyebrow: "Kopi & minuman susu botolan",
  title: "Tujuh rasa, satu botol favoritmu.",
  lede: "Racikan segar tiap hari, dibotolkan 250 ml. Tinggal pilih, kocok, minum.",
  primaryCta: { label: "Pesan Sekarang", href: "#pesan" },
  secondaryCta: { label: "Lihat 7 Varian", href: "#varian" },
  image: {
    src: "/images/hero-7-botol-tanpa-teks.jpg",
    alt: "Tujuh botol BotolKopiku: Chocolate Signature, Caramel Macchiato, Matcha Latte, Roasted Oolong Milk Tea, Butterscotch Latte, Kopi Susu Gula Aren, dan Americano",
    width: 1080,
    height: 822,
  },
  ogImage: "/images/hero-7-botol.jpg",
};

export const variantSection = {
  eyebrow: "Varian Rasa",
  title: "Pilih yang paling kamu banget.",
  lede: "Empat kopi, tiga tanpa kopi. Harga untuk botol 250 ml.",
};

export const fresh = {
  eyebrow: "Dibuat Fresh",
  title: "Diracik tiap hari, bukan stok gudang.",
  lede: "Botol-botol ini baru saja selesai dibuat. Kami produksi rutin supaya yang sampai ke kamu selalu segar.",
  video: {
    src: "/video/dibuat-fresh.mp4",
    poster: "/video/dibuat-fresh-poster.jpg",
    label: "Video deretan botol BotolKopiku yang baru selesai diproduksi",
  },
  points: [
    { title: "Segar setiap hari", body: "Diproduksi rutin, bukan ditimbun." },
    { title: "Tanpa pengawet", body: "Simpan di kulkas, nikmati selagi segar." },
    { title: "Kocok dulu", body: "Biar rasa dan susunya menyatu sempurna." },
  ],
};

export const realPhotos = {
  eyebrow: "Asli di Tangan",
  title: "Bukan render. Ini botolnya.",
  lede: "Foto asli dari dapur dan pelanggan kami.",
  photos: [
    { src: "/images/asli-gula-aren.jpg", alt: "Botol Kopi Susu Gula Aren di telapak tangan", width: 1200, height: 2132 },
    { src: "/images/botol-berembun.jpg", alt: "Botol BotolKopiku dan Ngurmaa berembun di dalam cooler", width: 1080, height: 1076 },
    { src: "/images/asli-butterscotch.jpg", alt: "Botol Butterscotch Latte dipegang tangan", width: 1200, height: 2132 },
  ],
};

export const order = {
  eyebrow: "Cara Pesan",
  title: "Pesan semudah kirim chat.",
  steps: ["Pilih varian & ukuran", "Kirim pesan ke kami", "Botol dingin sampai di tanganmu"],
  decorImage: { src: "/images/botol-gula-aren-cutout.png", alt: "", width: 640, height: 1108 },
  channels: {
    instagram: {
      title: "Instagram",
      body: "DM kami untuk pesan, sekalian intip promo terbaru.",
      cta: "DM",
    },
    whatsapp: {
      title: "WhatsApp",
      body: "Sebutkan varian, ukuran, dan jumlah botolnya ya.",
      cta: "Chat WhatsApp",
      fallback: "Nomor WhatsApp segera hadir",
    },
  },
};

export const footer = {
  note: "Kopi & minuman susu botolan. Racikan segar, tiap hari.",
  copyright: `© ${new Date().getFullYear()} BotolKopiku`,
};

export const formatRupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

/** Link WhatsApp siap pakai, atau null kalau nomor belum diisi. */
export function whatsappLink(message = brand.whatsapp.message): string | null {
  if (!brand.whatsapp.number) return null;
  return `https://wa.me/${brand.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
