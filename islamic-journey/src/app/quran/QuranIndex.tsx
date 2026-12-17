"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeader, Section, ProgressBar, Empty } from "@/components/ui";
import { useSurahList } from "@/lib/use-surah";
import { update, useData, useHydrated } from "@/lib/store";
import { TOTAL_AYAH } from "@/lib/quran";
import { usePremium } from "@/components/Premium";
import { Icon } from "@/components/Icon";
import { appToday } from "@/lib/location";
import { OfflineQuran } from "@/components/OfflineQuran";

function fold(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
}

export function QuranIndex() {
  const { data: list, error, loading, retry } = useSurahList();
  const data = useData();
  const hydrated = useHydrated();
  const premium = usePremium();
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"surah" | "bookmark">("surah");

  // Pencarian "2:255", "albaqarah 255", "al-kahfi", "18", atau arti surah.
  const result = useMemo(() => {
    if (!list) return [];
    const query = q.trim();
    if (!query) return list.map((s) => ({ s, ayah: undefined as number | undefined }));
    const ref = query.match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/);
    if (ref) {
      const s = list.find((x) => x.nomor === Number(ref[1]));
      return s && Number(ref[2]) <= s.jumlahAyat ? [{ s, ayah: Number(ref[2]) }] : [];
    }
    const named = query.match(/^(.*?)\s+(\d{1,3})$/);
    const name = fold(named ? named[1] : query);
    const ayah = named ? Number(named[2]) : undefined;
    return list
      .filter((s) => String(s.nomor) === query || fold(s.namaLatin).includes(name) || fold(s.arti).includes(name))
      .map((s) => ({ s, ayah: ayah && ayah <= s.jumlahAyat ? ayah : undefined }));
  }, [list, q]);

  const khatamRead = Object.keys(data.quran.khatam.read).length;
  const todayRead = data.quran.readLog[appToday(data.settings, new Date())] ?? 0;

  return (
    <div>
      <PageHeader title="Al-Qur'an" lead="Teks Arab, transliterasi, dan terjemahan Kemenag RI dari sumber resmi." />

      {hydrated && data.quran.lastRead && (
        <Section className="pb-4">
          <Link href={`/quran/${data.quran.lastRead.surah}#ayat-${data.quran.lastRead.ayah}`} className="flex items-center gap-4 rounded-2xl bg-emerald text-on-dark p-5 hover:bg-emerald-deep">
            <Icon name="book" className="text-brass" />
            <span className="flex-1">
              <span className="block text-sm text-on-dark-2">Terakhir dibaca</span>
              <span className="block font-semibold">
                {data.quran.lastRead.name}, ayat {data.quran.lastRead.ayah}
              </span>
            </span>
            <Icon name="chevron" size={18} />
          </Link>
        </Section>
      )}

      {hydrated && premium && (
        <Section className="pb-4">
          <div className="panel p-5 grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <p className="text-sm text-ink-2">Target hari ini</p>
              <p className="font-semibold tnum">
                {todayRead} dari {data.quran.dailyTargetAyah} ayat
              </p>
              <ProgressBar value={todayRead / data.quran.dailyTargetAyah} label="Target membaca hari ini" />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-ink-2">Khatam ke-{data.quran.khatam.round}</p>
              <p className="font-semibold tnum">
                {((khatamRead / TOTAL_AYAH) * 100).toFixed(1)}% · {khatamRead} ayat
              </p>
              <ProgressBar value={khatamRead / TOTAL_AYAH} label="Progres khatam" />
            </div>
            <label className="sm:col-span-2 flex items-center gap-3 text-sm">
              Target harian
              <select
                className="field !w-auto !min-h-10"
                value={data.quran.dailyTargetAyah}
                onChange={(e) => update((d) => void (d.quran.dailyTargetAyah = Number(e.target.value)))}
              >
                {[5, 10, 20, 30, 50, 100, 208].map((n) => (
                  <option key={n} value={n}>
                    {n === 208 ? "208 ayat (khatam 30 hari)" : `${n} ayat`}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </Section>
      )}

      <Section className="pb-3 space-y-3">
        <label className="relative block">
          <span className="sr-only">Cari surah atau ayat</span>
          <Icon name="search" size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-2" />
          <input className="field !pl-10" placeholder="Cari surah, mis. Al-Kahfi atau 2:255" value={q} onChange={(e) => setQ(e.target.value)} type="search" />
        </label>
        <div role="tablist" className="flex gap-2">
          <button role="tab" aria-selected={tab === "surah"} className="chip" onClick={() => setTab("surah")}>
            Surah
          </button>
          <button role="tab" aria-selected={tab === "bookmark"} className="chip" onClick={() => setTab("bookmark")}>
            Bookmark {hydrated && data.quran.bookmarks.length ? `(${data.quran.bookmarks.length})` : ""}
          </button>
        </div>
      </Section>

      <Section>
        {tab === "bookmark" ? (
          hydrated && data.quran.bookmarks.length ? (
            <ul className="panel divide-y divide-line">
              {data.quran.bookmarks.map((b) => (
                <li key={`${b.surah}:${b.ayah}`}>
                  <Link href={`/quran/${b.surah}#ayat-${b.ayah}`} className="flex items-center gap-3 px-5 py-4 hover:bg-paper-2">
                    <Icon name="bookmark" size={18} className="text-brass-ink" />
                    <span className="flex-1 font-medium">
                      {b.name}, ayat {b.ayah}
                    </span>
                    <Icon name="chevron" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Empty title="Belum ada bookmark">Ketuk ikon penanda di samping ayat saat membaca untuk menyimpannya di sini.</Empty>
          )
        ) : loading ? (
          <div className="space-y-2" aria-busy="true">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="h-16 rounded-xl bg-paper-2 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <Empty title="Daftar surah belum bisa dimuat">
            <p>{error}</p>
            <button className="btn-quiet" onClick={retry}>
              Coba lagi
            </button>
          </Empty>
        ) : result.length === 0 ? (
          <Empty title="Tidak ada surah yang cocok">Coba nama latin (Yasin), nomor surah (36), atau rujukan ayat (36:58).</Empty>
        ) : (
          <ul className="panel divide-y divide-line">
            {result.map(({ s, ayah }) => (
              <li key={s.nomor}>
                <Link href={`/quran/${s.nomor}${ayah ? `#ayat-${ayah}` : ""}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-paper-2">
                  <span className="grid place-items-center size-10 shrink-0 rounded-full border border-line text-sm font-semibold tnum text-ink-2">{s.nomor}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold">
                      {s.namaLatin}
                      {ayah ? <span className="text-brass-ink"> : {ayah}</span> : null}
                    </span>
                    <span className="block text-sm text-ink-2 truncate">
                      {s.arti} · {s.jumlahAyat} ayat · {s.tempatTurun}
                    </span>
                  </span>
                  <span lang="ar" dir="rtl" className="font-arabic text-2xl text-ink">
                    {s.nama}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <Section className="pt-8">
        <OfflineQuran />
      </Section>
    </div>
  );
}
