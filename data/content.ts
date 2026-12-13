// Semua konten BotolKopiku di satu tempat. Ubah harga/teks di sini saja.

export const brand = {
  name: "BotolKopiku",
  partner: "Ngurmaa",
  tagline: "Racikan segar, tiap hari. Kopi enak, mood naik.",
  instagram: { botolkopiku: "botolkopiku_", ngurmaa: "ngurmaa.id" },
  instagramUrl: "https://www.instagram.com/botolkopiku_/",
  colors: {
    cream: "#F3EBDD",
    creamCard: "#EBDCC6",
    brown: "#4A2C20",
    white: "#FFFFFF",
  },
};

export const nav = [
  { label: "Varian", href: "#varian" },
  { label: "Harga", href: "#harga" },
  { label: "Pesan", href: "#pesan" },
];

export const hero = {
  title: "Setiap tegukan, cerita yang segar",
  // subjudul memakai brand.tagline
  primaryCta: { label: "Lihat Varian", href: "#varian" },
  secondaryCta: { label: "Pesan via Instagram" }, // link: brand.instagramUrl
  image: {
    src: "/images/hero-7-botol-tanpa-teks.webp",
    alt: "Tujuh botol BotolKopiku: Chocolate Signature, Caramel Macchiato, Matcha Latte, Roasted Oolong Milk Tea, Butterscotch Latte, Kopi Susu Gula Aren, dan Americano",
    width: 1080,
    height: 822,
  },
};

export const variantSection = {
  eyebrow: "Varian",
  title: "Pilih rasa yang paling kamu banget",
  lede: "Empat racikan kopi, empat tanpa kopi. Semua dibuat segar setiap hari.",
  categories: {
    coffee: "Coffee Series",
    "non-coffee": "Non Coffee",
  },
  partnerPrefix: "by", // tampil sebagai "by Ngurmaa" pada varian kolaborasi
  priceLink: { label: "Lihat harga semua ukuran", href: "#harga" },
};

export const priceSection = {
  eyebrow: "Harga",
  title: "Pilih ukuran, sesuaikan kebutuhan",
  lede: "Satu botol buat diri sendiri, atau satu liter buat rame-rame.",
  variantColumn: "Varian",
  highlightSize: "250 ml", // kolom yang diberi sorotan
  poSize: "150 ml", // ukuran yang diberi tanda * (lihat orderNote)
};

export const orderSection = {
  eyebrow: "Pesan",
  title: "Pesan cukup lewat DM",
  lede: "Kirim DM ke Instagram kami. Biar cepat diproses, pakai format pesan di bawah ini.",
  steps: ["Pilih varian dan ukuran", "Salin format pesan", "Kirim lewat DM Instagram"],
  template: {
    title: "Format pesan",
    text: "Halo BotolKopiku! Saya mau pesan:\n- Varian: \n- Ukuran: 250 ml\n- Jumlah: \n- Nama: ",
    copyLabel: "Salin format",
    copiedLabel: "Tersalin!",
  },
  primaryCta: { label: "Kirim DM" }, // + @botolkopiku_
  partnerCta: { label: "Pesan Susu Kurma" }, // + @ngurmaa.id
  image: { src: "/images/botol-gula-aren-cutout.webp", alt: "", width: 640, height: 1108 },
};

/** Link langsung ke DM Instagram, mis. dmUrl("botolkopiku_"). */
export const dmUrl = (handle: string) => `https://ig.me/m/${handle}`;

export const sizes = ["150 ml", "250 ml", "1000 ml"] as const;

export type Variant = {
  id: string;
  name: string;
  category: "coffee" | "non-coffee";
  description: string;
  tagline: string | null; // tulisan kecil di label botol
  accent: string; // warna garis & judul varian
  prices: [number, number, number]; // 150 ml, 250 ml, 1000 ml (Rupiah)
  image: string;
  byPartner?: boolean;
};

export const variants: Variant[] = [
  {
    id: "americano",
    name: "Americano",
    category: "coffee",
    description: "Espresso murni, air panas, tanpa basa-basi",
    tagline: "Bangun, Fokus, Gas",
    accent: "#1E1A17",
    prices: [9000, 14000, 45000],
    image: "/images/variants/americano.png",
  },
  {
    id: "kopi-susu-gula-aren",
    name: "Kopi Susu Gula Aren",
    category: "coffee",
    description: "Racikan legendaris, manis karamel gula aren",
    tagline: "Santai Dulu, Sruput Dulu",
    accent: "#C8202A",
    prices: [13000, 20000, 69000],
    image: "/images/variants/kopi-susu-gula-aren.png",
  },
  {
    id: "butterscotch-latte",
    name: "Butterscotch Latte",
    category: "coffee",
    description: "Espresso lembut dengan sentuhan butterscotch hangat",
    tagline: "Creamy Banget, Happy Terus",
    accent: "#E3A12A",
    prices: [14000, 21000, 73000],
    image: "/images/variants/butterscotch-latte.png",
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    category: "coffee",
    description: "Lapisan espresso, susu, dan karamel manis",
    tagline: "Smooth, Sweet, Repeat",
    accent: "#C9773A",
    prices: [14000, 21000, 73000],
    image: "/images/variants/caramel-macchiato.png",
  },
  {
    id: "chocolate-signature",
    name: "Chocolate Signature",
    category: "non-coffee",
    description: "Cokelat pekat dan creamy, favorit sepanjang masa",
    tagline: "Manisnya Bikin Senyum" /* TODO: cek label */,
    accent: "#5A3524",
    prices: [14500, 22000, 82000],
    image: "/images/variants/chocolate-signature.png",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "non-coffee",
    description: "Matcha premium, lembut dengan rasa earthy khas",
    tagline: "Green Flag Dalam Setiap Tegukan",
    accent: "#5E8A2E",
    prices: [14500, 22000, 82000],
    image: "/images/variants/matcha-latte.png",
  },
  {
    id: "roasted-oolong-milk-tea",
    name: "Roasted Oolong Milk Tea",
    category: "non-coffee",
    description: "Teh oolong panggang, creamy milk tea",
    tagline: "Mulai Tegukan, Langsung Ketagihan",
    accent: "#B8642F",
    prices: [12000, 18000, 61000],
    image: "/images/variants/roasted-oolong-milk-tea.png",
  },
  {
    id: "susu-kurma-premium",
    name: "Susu Kurma Premium",
    category: "non-coffee",
    description: "Susu segar dengan sari kurma pilihan, manis alami (by Ngurmaa)",
    tagline: null,
    accent: "#8E2B1E",
    prices: [11000, 17000, 57000],
    image: "/images/variants/susu-kurma-premium.png",
    byPartner: true,
  },
];

export const benefits = [
  "Bahan Premium",
  "Tanpa Pengawet",
  "Segar Setiap Hari",
  "Cocok Segala Aktivitas",
];

export const orderNote = "Ukuran 150 ml wajib PO dan ada minimal pembelian.";

export const formatRupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");
