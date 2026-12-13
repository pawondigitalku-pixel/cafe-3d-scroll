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
  { label: "Galeri", href: "#galeri" },
  { label: "Pesan", href: "#pesan" },
];

export const hero = {
  title: "Setiap tegukan, cerita yang segar",
  // subjudul memakai brand.tagline
  primaryCta: { label: "Lihat Varian", href: "#varian" },
  secondaryCta: { label: "Pesan via Instagram" }, // link: akun Instagram di /pengaturan
  ring: "Racikan segar tiap hari · Kopi enak, mood naik · ", // teks melingkar di sekitar botol
  bottleVariant: "kopi-susu-gula-aren", // botol 3D yang tampil di hero
  scrollHint: "Gulir pelan-pelan",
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
  priceLabel: "Harga", // "Harga Rp 20.000 / 250 ml"
};

export const priceSection = {
  eyebrow: "Harga",
  title: "Pilih ukuran, sesuaikan kebutuhan",
  lede: "Satu botol buat diri sendiri, atau satu liter buat rame-rame.",
  variantColumn: "Varian",
  highlightSize: "250 ml", // kolom yang diberi sorotan
  poSize: "150 ml", // ukuran yang diberi tanda * (lihat orderNote)
};

export const gallerySection = {
  eyebrow: "Galeri",
  title: "Dibuat fresh, langsung dari dapur",
  lede: "Bukan stok gudang. Diracik, dibotolkan, lalu sampai ke tanganmu.",
  videoLabel: { pause: "Jeda video", play: "Putar video" },
  items: [
    { type: "video", src: "/video/dibuat-fresh.mp4", poster: "/video/dibuat-fresh-poster.jpg", width: 1280, height: 720, caption: "Diracik setiap pagi" },
    { type: "image", src: "/images/asli-gula-aren.webp", width: 1200, height: 2132, alt: "Botol Kopi Susu Gula Aren dipegang di tangan", caption: "Kopi Susu Gula Aren" },
    { type: "image", src: "/images/botol-berembun.webp", width: 1080, height: 1076, alt: "Botol-botol BotolKopiku berembun dingin di dalam kotak pendingin", caption: "Dingin, siap diantar" },
    { type: "image", src: "/images/asli-butterscotch.webp", width: 1200, height: 2132, alt: "Botol Butterscotch Latte dipegang di tangan", caption: "Butterscotch Latte" },
  ],
} as const;

export const orderSection = {
  eyebrow: "Pesan",
  title: "Tinggal chat, kami siapkan",
  lede: "Pesan lewat kontak di bawah. Biar cepat diproses, pakai format pesan ini.",
  steps: ["Pilih varian dan ukuran", "Salin format pesan", "Kirim lewat chat"],
  template: {
    title: "Format pesan",
    text: "Halo BotolKopiku! Saya mau pesan:\n- Varian: \n- Ukuran: 250 ml\n- Jumlah: \n- Nama: ",
    copyLabel: "Salin format",
    copiedLabel: "Tersalin!",
  },
  whatsappCta: { label: "Pesan via WhatsApp" },
  primaryCta: { label: "Kirim DM" }, // + @akun Instagram BotolKopiku
  partnerCta: { label: "Pesan Susu Kurma" }, // + @akun Instagram Ngurmaa
  image: { src: "/images/botol-gula-aren-cutout.webp", alt: "", width: 640, height: 1108 },
  ring: "Pesan hari ini · Diantar segar · ",
  bottleVariant: "kopi-susu-gula-aren",
  noContact: "Kontak pemesanan sedang diperbarui. Coba lagi sebentar ya.",
};

export const footer = {
  wordmark: "BotolKopiku",
  partnerLine: "Partner resmi Ngurmaa · Susu Kurma Premium",
  copyright: "© 2026 BotolKopiku",
};

/**
 * Kontak bawaan. Bisa diubah tanpa coding lewat halaman /pengaturan
 * (nilai dari /pengaturan menimpa nilai di sini).
 */
export const contactDefaults = {
  whatsappNumber: "", // kosong = tombol WhatsApp disembunyikan sampai diisi di /pengaturan
  whatsappMessage: orderSection.template.text,
  instagramBotolkopiku: "botolkopiku_",
  instagramNgurmaa: "ngurmaa.id",
};

export const adminPage = {
  title: "Pengaturan kontak",
  lede: "Ubah nomor WhatsApp dan akun Instagram yang tampil di website. Kolom yang dikosongkan akan disembunyikan.",
  notConfigured: {
    title: "Kata sandi admin belum diatur",
    steps: [
      "Buat file .env.local di folder proyek (salin dari .env.example).",
      "Isi ADMIN_PASSWORD dengan kata sandi minimal 8 karakter.",
      "Matikan lalu jalankan ulang npm run dev.",
    ],
  },
  login: { label: "Kata sandi", submit: "Masuk", error: "Kata sandi salah." },
  fields: {
    whatsappNumber: { label: "Nomor WhatsApp", hint: "Boleh diawali 0 atau 62. Contoh: 0812 3456 7890." },
    whatsappMessage: { label: "Pesan otomatis WhatsApp", hint: "Teks yang sudah terisi saat pembeli membuka chat." },
    instagramBotolkopiku: { label: "Instagram BotolKopiku", hint: "Username tanpa @." },
    instagramNgurmaa: { label: "Instagram Ngurmaa", hint: "Username tanpa @." },
  },
  save: "Simpan",
  saved: "Tersimpan. Website sudah memakai kontak baru.",
  invalid: "Periksa lagi kolom yang ditandai.",
  sessionExpired: "Sesi habis. Silakan masuk lagi.",
  logout: "Keluar",
  viewSite: "Lihat website",
  test: "Coba link",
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
  liquid: string; // warna isi botol pada botol 3D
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
    liquid: "#2B1A12",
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
    liquid: "#B98455",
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
    liquid: "#D2A465",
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
    liquid: "#BE8650",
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
    liquid: "#5E3A28",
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
    liquid: "#9DB86A",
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
    liquid: "#BF9068",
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
    liquid: "#C9A27C",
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
