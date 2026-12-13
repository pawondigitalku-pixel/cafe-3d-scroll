// Semua konten BotolKopiku di satu tempat. Ubah harga/teks di sini saja.

export const brand = {
  name: "BotolKopiku",
  partner: "Ngurmaa",
  tagline: "Racikan segar, tiap hari. Kopi enak, mood naik.",
  instagram: { botolkopiku: "botolkopiku_", ngurmaa: "ngurmaa.id" },
  colors: {
    cream: "#F3EBDD",
    creamCard: "#EBDCC6",
    brown: "#4A2C20",
    white: "#FFFFFF",
  },
};

/** Foto botol yang tampil kalau botol 3D tidak bisa dijalankan perangkat. */
export const bottleFallback = { src: "/images/botol-gula-aren-cutout.webp", width: 640, height: 1108 };

/** Layar pembuka sebelum halaman tampil. */
export const intro = { label: "Meracik", sub: "Kopi & minuman susu botolan" };

export const nav = {
  menu: "Menu",
  close: "Tutup",
  order: "Pesan",
  links: [
    { label: "Varian", href: "#varian" },
    { label: "Racikan", href: "#racikan" },
    { label: "Koleksi", href: "#koleksi" },
    { label: "Harga", href: "#harga" },
    { label: "Dapur", href: "#dapur" },
    { label: "Pesan", href: "#pesan" },
  ],
  variantsTitle: "Semua varian",
};

export const hero = {
  title: "Setiap tegukan, cerita yang segar",
  // subjudul memakai brand.tagline
  ring: "Diracik pagi ✦ Dibotolkan segar ✦ Langsung diantar ✦ ", // teks melingkar di tepi lingkaran
  edition: ["8 varian", "Dibuat segar setiap hari"],
  prev: "Varian sebelumnya",
  next: "Varian berikutnya",
  scrollHint: "Gulir untuk kenalan",
  startVariant: "kopi-susu-gula-aren", // varian yang tampil pertama kali
};

export const spotlight = {
  eyebrow: "Varian pilihan",
  specs: {
    category: "Kategori",
    ingredients: "Bahan utama",
    serve: "Penyajian",
    maker: "Dibuat oleh",
  },
  serveValue: "Dingin, langsung minum",
  sizeLabel: "Pilih ukuran",
  ctaWhatsapp: "Pesan via WhatsApp",
  ctaInstagram: "Pesan via DM",
  // foto asli yang tampil mengambang di samping botol
  photos: {
    "kopi-susu-gula-aren": "/images/asli-gula-aren.webp",
    "butterscotch-latte": "/images/asli-butterscotch.webp",
    default: "/images/botol-berembun.webp",
  } as Record<string, string>,
  photoAlt: "Foto asli botol BotolKopiku",
};

export const racikan = {
  eyebrow: "Racikan",
  title: (n: number) => `${["Nol", "Satu", "Dua", "Tiga", "Empat"][n] ?? n} bahan, satu rasa.`,
  lede: "Tidak banyak bahan, tapi semuanya dipilih dan diracik segar setiap hari.",
  roles: ["Dasar", "Paduan", "Sentuhan"], // label urutan bahan ke-1, ke-2, ke-3
};

export const koleksi = {
  eyebrow: "Koleksi",
  title: "Semua varian",
  hint: "Ketuk botol untuk lihat detailnya",
  band: "Racikan segar ✦ Tanpa pengawet ✦ Bahan premium ✦ Segar setiap hari ✦ ",
};

export const variantSection = {
  categories: {
    coffee: "Coffee Series",
    "non-coffee": "Non Coffee",
  },
  partnerPrefix: "by", // tampil sebagai "by Ngurmaa" pada varian kolaborasi
};

export const priceSection = {
  eyebrow: "Harga",
  title: "Pilih ukuran, sesuaikan kebutuhan",
  lede: "Satu botol buat diri sendiri, atau satu liter buat rame-rame.",
  variantColumn: "Varian",
  highlightSize: "250 ml", // kolom yang diberi sorotan
  poSize: "150 ml", // ukuran yang diberi tanda * (lihat orderNote)
};

export const dapur = {
  eyebrow: "Dapur",
  title: "Dari dapur kami",
  lede: "Bukan stok gudang. Diracik, dibotolkan, lalu sampai ke tanganmu.",
  videoLabel: { pause: "Jeda video", play: "Putar video" },
  panels: [
    { type: "video", src: "/video/dibuat-fresh.mp4", poster: "/video/dibuat-fresh-poster.jpg", width: 1280, height: 720, big: "Diracik setiap pagi." },
    { type: "image", src: "/images/asli-gula-aren.webp", width: 1200, height: 2132, alt: "Botol Kopi Susu Gula Aren dipegang di tangan", big: "Pas di genggaman." },
    { type: "image", src: "/images/botol-berembun.webp", width: 1080, height: 1076, alt: "Botol-botol BotolKopiku berembun dingin di dalam kotak pendingin", big: "Dingin, siap diantar." },
    { type: "image", src: "/images/asli-butterscotch.webp", width: 1200, height: 2132, alt: "Botol Butterscotch Latte dipegang di tangan", big: "Tinggal sruput." },
  ],
} as const;

const defaultTemplate = "Halo BotolKopiku! Saya mau pesan:\n- Varian: \n- Ukuran: 250 ml\n- Jumlah: \n- Nama: ";

export const orderSection = {
  eyebrow: "Pesan",
  title: ["Yuk, racik", "pesananmu."],
  lede: "Chat kami, sebutkan varian dan ukuran. Biar cepat diproses, pakai format pesan di bawah.",
  circle: "Chat kami ✦ Chat kami ✦ ", // tombol bulat berputar
  topicsTitle: "Mau pesan apa?",
  // pilihan cepat: membuka WhatsApp dengan pesan yang sudah terisi
  topics: [
    { label: "Pesan satuan", message: defaultTemplate },
    { label: "1 liter untuk acara", message: "Halo BotolKopiku! Saya mau pesan ukuran 1000 ml untuk acara:\n- Varian: \n- Jumlah: \n- Tanggal: \n- Nama: " },
    { label: "PO 150 ml", message: "Halo BotolKopiku! Saya mau PO ukuran 150 ml:\n- Varian: \n- Jumlah: \n- Nama: " },
  ],
  template: {
    title: "Format pesan",
    text: defaultTemplate,
    copyLabel: "Salin format",
    copiedLabel: "Tersalin!",
  },
  labels: { whatsapp: "WhatsApp", instagram: "Instagram", partner: "Susu Kurma" },
  noContact: "Kontak pemesanan sedang diperbarui. Coba lagi sebentar ya.",
};

/** Isi pesan WhatsApp saat memesan varian tertentu dari bagian Varian. */
export const orderMessage = (variantName: string, size: string) =>
  `Halo BotolKopiku! Saya mau pesan:\n- Varian: ${variantName}\n- Ukuran: ${size}\n- Jumlah: \n- Nama: `;

export const footer = {
  wordmark: "BotolKopiku",
  partnerLine: "Partner resmi Ngurmaa · Susu Kurma Premium",
  copyright: "© 2026 BotolKopiku",
  columns: { menu: "Menu", contact: "Kontak" },
};

/**
 * Kontak bawaan. Bisa diubah tanpa coding lewat halaman /pengaturan
 * (nilai dari /pengaturan menimpa nilai di sini).
 */
export const contactDefaults = {
  whatsappNumber: "", // kosong = tombol WhatsApp disembunyikan sampai diisi di /pengaturan
  whatsappMessage: defaultTemplate,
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
  saveFailed: "Gagal menyimpan. Coba lagi sebentar lagi.",
  sessionExpired: "Sesi habis. Silakan masuk lagi.",
  logout: "Keluar",
  viewSite: "Lihat website",
  test: "Coba link",
};

export const sizes = ["150 ml", "250 ml", "1000 ml"] as const;

export type Variant = {
  id: string;
  name: string;
  category: "coffee" | "non-coffee";
  description: string;
  tagline: string | null; // tulisan kecil di label botol
  accent: string; // warna garis & judul varian
  liquid: string; // warna isi botol pada botol 3D
  ingredients: string[]; // bahan utama (sesuai deskripsi di daftar harga)
  prices: [number, number, number]; // 150 ml, 250 ml, 1000 ml (Rupiah)
  image: string; // foto botol per varian (tampil otomatis kalau filenya ada)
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
    ingredients: ["Espresso", "Air"],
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
    ingredients: ["Espresso", "Susu segar", "Gula aren"],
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
    ingredients: ["Espresso", "Susu segar", "Butterscotch"],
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
    ingredients: ["Espresso", "Susu segar", "Karamel"],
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
    ingredients: ["Cokelat", "Susu segar"],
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
    ingredients: ["Matcha", "Susu segar"],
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
    ingredients: ["Teh oolong panggang", "Susu segar"],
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
    ingredients: ["Susu segar", "Sari kurma"],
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
