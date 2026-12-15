"use client";

import Link from "next/link";
import type { Bacaan as BacaanT, QuranRef } from "@/content/types";
import { useSurah } from "@/lib/use-surah";
import { useData } from "@/lib/store";
import { Arabic } from "./ui";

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

export function BacaanBody({ b }: { b: BacaanT }) {
  const { showLatin, showTranslation } = useData().settings;
  if (b.quran) return <QuranSnippet q={b.quran} />;
  return (
    <div className="space-y-3">
      {b.arab && <Arabic>{b.arab}</Arabic>}
      {showLatin && b.latin && <p className="text-ink-2 italic">{b.latin}</p>}
      {showTranslation && b.arti && <p>{b.arti}</p>}
    </div>
  );
}

export function BacaanCard({ b, action }: { b: BacaanT; action?: React.ReactNode }) {
  return (
    <article className="panel p-5 space-y-4" id={b.id}>
      <div className="flex items-start gap-3">
        <h3 className="font-semibold text-lg leading-snug flex-1">{b.title}</h3>
        {b.count && b.count > 1 && <span className="text-sm text-brass-ink font-semibold tnum shrink-0">{b.count}×</span>}
      </div>
      <BacaanBody b={b} />
      {b.note && <p className="text-sm text-ink-2">{b.note}</p>}
      <div className="flex items-end justify-between gap-4 pt-1 border-t border-line">
        <p className="text-sm text-ink-2 pt-3">Sumber: {b.ref}</p>
        {action}
      </div>
    </article>
  );
}
