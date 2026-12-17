import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Kebijakan privasi" };

export default function Page() {
  return (
    <Prose title="Kebijakan privasi" updated="15 Desember 2026">
      <p className="rounded-xl border border-brass/50 bg-brass/10 px-4 py-3 text-sm">
        Draf kebijakan. Sesuaikan dengan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi dan tinjau bersama penasihat hukum sebelum rilis.
      </p>

      <h2>Data yang tersimpan di perangkat Anda</h2>
      <p>Lokasi untuk jadwal salat, pengaturan, bookmark, riwayat bacaan, catatan ibadah, dzikir, Ramadan, dan jurnal disimpan di penyimpanan browser perangkat Anda. Data ini tidak dikirim ke server kecuali Anda memakai sinkronisasi cloud.</p>

      <h2>Data yang kami simpan di server</h2>
      <ul>
        <li>Akun: email, nama panggilan, dan kata sandi yang di-hash oleh penyedia autentikasi (Supabase).</li>
        <li>Pembelian: nomor pesanan dan email pembeli dari Lynk.id untuk memverifikasi lisensi.</li>
        <li>Cadangan cloud: salinan catatan Anda, hanya bila Anda menekan “Sinkronkan”.</li>
        <li>Catatan percobaan aktivasi untuk mencegah penyalahgunaan kode lisensi.</li>
      </ul>

      <h2>Lokasi</h2>
      <p>Koordinat dipakai di perangkat untuk menghitung jadwal salat dan arah kiblat, dibulatkan sekitar 10 meter, dan tidak dikirim ke server kami kecuali sebagai bagian dari cadangan cloud.</p>

      <h2>Layanan pihak ketiga</h2>
      <ul>
        <li>EQuran.id: teks Al-Qur&apos;an, terjemahan, tafsir, dan audio. Permintaan teks diteruskan lewat server kami; audio murottal diputar langsung dari server penyedia.</li>
        <li>Supabase: autentikasi dan basis data.</li>
        <li>Lynk.id: pemrosesan pembayaran, tunduk pada kebijakan privasi Lynk.id.</li>
      </ul>
      <p>Kami tidak memakai iklan dan tidak menjual data pribadi.</p>

      <h2>Hak Anda</h2>
      <p>Anda dapat mengunduh, memulihkan, dan menghapus data di perangkat melalui Pengaturan, serta meminta akses atau penghapusan data akun melalui <Link href="/bantuan#hapus-akun">halaman bantuan</Link>.</p>
    </Prose>
  );
}
