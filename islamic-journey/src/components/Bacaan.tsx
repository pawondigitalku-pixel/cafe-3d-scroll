"use client";

import Link from "next/link";
import type { QuranRef } from "@/content/types";
import { useSurah } from "@/lib/use-surah";
import { useData } from "@/lib/store";
import { Arabic } from "./ui";
import type { PublicBacaan } from "@/content/policy";

/** Ayat Al-Qur'an diambil dari sumber; aplikasi tidak menyimpan salinan teks ayat sendiri. */
export function QuranSnippet({ q }: { q: QuranRef }) {
  const { data, error, loading, retry } = useSurah(q.surah);
  const { showLatin, showTranslation } = useData().settings;
  if (loading) return <div className="h-24 rounded-xl bg-paper-2 animate-pulse" aria-busy="true" />;
  if (error || !data)
    return (
      <p className="text-sm text-ink-2">
        Ayat belum bisa dimuat ({error}).{" "}
        <button className="underline underline-offset-4" onClick={retry}>
          Coba lagi
        </button>
      </p>
    );
  const ayat = data.ayat.filter((a) => a.nomorAyat >= q.from && a.nomorAyat <= q.to);
  return (
    <div className="space-y-3">
      <Arabic>{ayat.map((a) => `${a.teksArab} ﴿${a.nomorAyat.toLocaleString("ar-EG")}﴾`).join(" ")}</Arabic>
      {showLatin && <p className="text-ink-2 italic">{ayat.map((a) => a.teksLatin).join(" ")}</p>}
      {showTranslation && <p>{ayat.map((a) => `${a.teksIndonesia} (${a.nomorAyat})`).join(" ")}</p>}
      <Link href={`/quran/${q.surah}#ayat-${q.from}`} className="text-sm text-brass-ink underline underline-offset-4">
        Buka di mushaf: QS {data.namaLatin} {q.from === q.to ? q.from : `${q.from}–${q.to}`}
      </Link>
    </div>
  );
}

export function BacaanBody({ b }: { b: PublicBacaan }) {
  const { showLatin, showTranslation } = useData().settings;
  if (b.quran) return <QuranSnippet q={b.quran} />;
  if (b.display !== "full") return null;
  return (
    <div className="space-y-3">
      {b.arabic && <Arabic>{b.arabic}</Arabic>}
      {showLatin && b.transliteration && <p className="text-ink-2 italic">{b.transliteration}</p>}
      {showTranslation && b.translation && <p>{b.translation}</p>}
    </div>
  );
}

/** Kartu bacaan. Hanya menerima bacaan yang sudah disaring server (lihat src/content/policy.ts). */
export function BacaanCard({ b, action }: { b: PublicBacaan; action?: React.ReactNode }) {
  const full = b.display === "full";
  return (
    <article className="panel p-5 space-y-4" id={b.id}>
      <div className="flex items-start gap-3">
        <h3 className="font-semibold text-lg leading-snug flex-1">{b.title}</h3>
        {full && b.repetitionCount && b.repetitionCount > 1 && <span className="text-sm text-brass-ink font-semibold tnum shrink-0">{b.repetitionCount}×</span>}
      </div>
      <BacaanBody b={b} />
      {full && b.note && <p className="text-sm text-ink-2">{b.note}</p>}
      <div className="flex items-end justify-between gap-4 pt-1 border-t border-line">
        <p className="text-sm text-ink-2 pt-3">
          {full ? `Sumber: ${b.referenceText}` : "Teks ayat dari sumber Al-Qur'an. Keterangan riwayat dan jumlah bacaan sedang diverifikasi."}
        </p>
        {action}
      </div>
    </article>
  );
}
