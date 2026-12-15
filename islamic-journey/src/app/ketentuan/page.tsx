import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Ketentuan penggunaan" };

export default function Page() {
  return (
    <Prose title="Ketentuan penggunaan" updated="15 Desember 2026">
      <p className="rounded-xl border border-brass/50 bg-brass/10 px-4 py-3 text-sm">
        Draf ketentuan. Mintalah penasihat hukum meninjau dan melengkapi identitas penjual sebelum aplikasi dijual.
      </p>

      <h2>1. Layanan</h2>
      <p>Islamic Journey adalah aplikasi web progresif untuk membantu ibadah dan belajar Islam: Al-Qur&apos;an digital, jadwal salat, arah kiblat, doa, dzikir, dan catatan ibadah pribadi.</p>

      <h2>2. Lisensi</h2>
      <ul>
        <li>Pembelian memberi lisensi pribadi, tidak eksklusif, dan tidak dapat dipindahtangankan untuk satu akun.</li>
        <li>Lisensi berlaku tanpa batas waktu selama layanan Islamic Journey beroperasi.</li>
        <li>Dilarang membagikan, menjual kembali, atau mempublikasikan kode lisensi. Lisensi yang disalahgunakan dapat dicabut.</li>
        <li>Pengembalian dana mengikuti kebijakan yang tercantum di halaman penjualan.</li>
      </ul>

      <h2>3. Akun</h2>
      <p>Anda bertanggung jawab menjaga kerahasiaan kata sandi dan atas aktivitas di akun Anda. Berikan email yang aktif agar pemulihan akun dan aktivasi lisensi dapat dilakukan.</p>

      <h2>4. Konten keagamaan</h2>
      <ul>
        <li>Teks Al-Qur&apos;an, terjemahan, tafsir, dan audio bersumber dari penyedia pihak ketiga yang disebutkan di aplikasi. Teks tidak dibuat atau diubah oleh kecerdasan buatan.</li>
        <li>Doa dan dzikir dicantumkan beserta rujukannya. Aplikasi ini tidak memberikan fatwa.</li>
        <li>Jadwal salat dan arah kiblat adalah hasil perhitungan astronomis. Ikuti ketetapan otoritas setempat bila terdapat perbedaan.</li>
      </ul>

      <h2>5. Batasan</h2>
      <p>Pengingat salat, fitur luring, dan sensor kompas bergantung pada perangkat dan browser, sehingga tidak dijamin bekerja di semua perangkat. Layanan diberikan sebagaimana adanya; kami berupaya menjaga ketersediaan dan keakuratannya.</p>

      <h2>6. Perubahan</h2>
      <p>Ketentuan dapat diperbarui. Perubahan penting akan diumumkan di aplikasi. Lihat juga <Link href="/privasi">kebijakan privasi</Link>.</p>
    </Prose>
  );
}
