import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Luring" };

export default function Page() {
  return (
    <Section className="pt-16 max-w-md text-center space-y-4">
      <h1 className="text-[1.75rem] font-semibold tracking-tight">Halaman ini belum tersimpan</h1>
      <p className="text-ink-2">Anda sedang luring dan halaman ini belum pernah dibuka di perangkat ini. Fitur berikut tetap bisa dipakai:</p>
      <div className="flex flex-wrap justify-center gap-2">
        {[["/", "Beranda"], ["/jadwal", "Jadwal salat"], ["/kiblat", "Kiblat"], ["/doa", "Doa"], ["/dzikir", "Dzikir"], ["/quran", "Al-Qur'an"]].map(([h, l]) => (
          <Link key={h} href={h} className="chip">{l}</Link>
        ))}
      </div>
    </Section>
  );
}
