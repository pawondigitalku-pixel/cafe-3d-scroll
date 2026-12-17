import type { Metadata } from "next";
import Link from "next/link";
import { Prose, STORE_URL, SUPPORT_EMAIL } from "@/components/Prose";

export const metadata: Metadata = { title: "Bantuan & pembelian" };

function Contact() {
  return SUPPORT_EMAIL ? (
    <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
  ) : (
    <span>alamat email bantuan yang tercantum di halaman penjualan</span>
  );
}

export default function Page() {
  return (
    <Prose title="Bantuan & pembelian">
      <h2>Cara membeli dan mengaktifkan</h2>
      <ol>
        <li>Beli Islamic Journey {STORE_URL ? <a href={STORE_URL} rel="noopener">di halaman penjualan</a> : "di halaman penjualan resmi"} (Lynk.id).</li>
        <li>
          Buat akun di <Link href="/daftar?lanjut=/aktivasi">halaman daftar</Link> dengan <strong>email yang sama</strong> dengan email pembelian.
        </li>
        <li>Buka tautan konfirmasi yang dikirim ke email Anda.</li>
        <li>
          Lisensi aktif otomatis. Bila belum, buka <Link href="/aktivasi">Aktivasi lisensi</Link> lalu tekan “Periksa pembelian”, atau masukkan kode lisensi bila Anda menerimanya.
        </li>
      </ol>

      <h2>Lisensi belum aktif</h2>
      <ul>
        <li>Pastikan email akun sama persis dengan email saat membeli, dan sudah dikonfirmasi.</li>
        <li>Pembayaran mungkin masih diproses. Tunggu beberapa menit lalu periksa lagi.</li>
        <li>Satu kode lisensi hanya bisa dipakai oleh satu akun.</li>
        <li>
          Masih bermasalah? Hubungi <Contact /> dengan menyertakan nomor pesanan dan email akun. Jangan kirim kata sandi Anda.
        </li>
      </ul>

      <h2>Memasang aplikasi di ponsel</h2>
      <ul>
        <li>Android (Chrome): buka menu ⋮ lalu pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.</li>
        <li>iPhone/iPad (Safari): tekan tombol Bagikan lalu “Tambah ke Layar Utama”.</li>
        <li>Komputer (Chrome/Edge): klik ikon instal di bilah alamat.</li>
      </ul>

      <h2>Penggunaan luring</h2>
      <p>
        Jadwal salat, arah kiblat, doa, dzikir, tasbih, dan catatan ibadah bisa dipakai tanpa internet setelah aplikasi pernah dibuka. Surah Al-Qur&apos;an tersedia luring setelah surah tersebut pernah dibuka. Audio murottal, tafsir, aktivasi, dan sinkronisasi memerlukan internet.
      </p>

      <h2>Pengingat salat</h2>
      <p>
        Pengingat berjalan selama aplikasi terbuka atau masih aktif di latar belakang. Browser dan sistem operasi (terutama iOS) dapat menunda atau menghentikannya, sehingga pengingat tidak dijamin muncul di semua perangkat.
      </p>

      <h2>Jadwal salat berbeda dengan masjid</h2>
      <p>
        Jadwal dihitung dari koordinat lokasi dengan metode yang Anda pilih di Pengaturan. Perbedaan 1–3 menit wajar karena pembulatan, ketinggian lokasi, dan ihtiyat. Gunakan koreksi manual di Pengaturan untuk menyesuaikan dengan jadwal masjid setempat.
      </p>

      <h2>Melaporkan kekeliruan konten</h2>
      <p>
        Bila menemukan kekeliruan pada teks Arab, latin, terjemahan, atau rujukan, kirimkan ke <Contact /> dengan menyebutkan nama bacaan atau nomor surah dan ayat. Kami memeriksa setiap laporan bersama peninjau.
      </p>

      <h2 id="hapus-akun">Menghapus akun</h2>
      <p>
        Kirim permintaan dari email akun Anda ke <Contact />. Kami menghapus akun, cadangan cloud, dan data terkait dalam 14 hari kerja. Catatan di perangkat dapat Anda hapus sendiri melalui Pengaturan → Hapus data di perangkat ini.
      </p>
    </Prose>
  );
}
