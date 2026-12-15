import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/ui";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "Belajar Islam" };

const PLANNED = [
  "Materi dasar Islam: rukun iman dan rukun Islam",
  "Panduan wudhu langkah demi langkah",
  "Panduan salat: syarat, rukun, dan bacaan",
  "Panduan puasa wajib dan sunnah",
  "Kisah para nabi",
  "Akhlak sehari-hari",
  "Pembelajaran untuk keluarga",
];

export default function Page() {
  return (
    <div>
      <PageHeader
        title="Belajar Islam"
        lead="Modul pembelajaran sedang disusun bersama peninjau. Setiap materi akan mencantumkan rujukan Al-Qur'an, hadis, dan kitab yang dipakai, serta nama peninjaunya."
      />
      <Section>
        <ul className="panel px-5 py-2 divide-y divide-line">
          {PLANNED.map((p) => (
            <li key={p} className="flex items-center gap-3 min-h-14">
              <Icon name="cap" size={20} className="text-sage" />
              <span className="flex-1">{p}</span>
              <span className="text-xs rounded-full bg-paper-2 px-2.5 py-1 text-ink-2">Segera</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-ink-2 mt-4">
          Sambil menunggu, Anda bisa membaca <Link href="/quran" className="underline underline-offset-4">Al-Qur&apos;an beserta tafsir</Link> dan{" "}
          <Link href="/doa" className="underline underline-offset-4">doa harian</Link> yang sudah dilengkapi rujukan.
        </p>
      </Section>
    </div>
  );
}
