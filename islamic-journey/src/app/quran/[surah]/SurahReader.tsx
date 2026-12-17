"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSurah } from "@/lib/use-surah";
import { update, useData, useHydrated } from "@/lib/store";
import { fetchTafsir, QARI_NAMES, type TafsirDetail } from "@/lib/quran";
import { appToday } from "@/lib/location";
import { useAuth } from "@/components/AuthProvider";
import { Locked } from "@/components/Premium";
import { Icon } from "@/components/Icon";
import { Empty } from "@/components/ui";

const ARABIC_DIGITS = (n: number) => n.toLocaleString("ar-EG");

export function SurahReader({ n }: { n: number }) {
  const { data: surah, error, loading, retry } = useSurah(n);
  const { data: fatihah } = useSurah(n !== 1 && n !== 9 ? 1 : null);
  const data = useData();
  const hydrated = useHydrated();
  const { premium, session, user } = useAuth();
  const s = data.settings;

  const [comfort, setComfort] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const [tafsir, setTafsir] = useState<TafsirDetail | null>(null);
  const [tafsirErr, setTafsirErr] = useState("");
  const [openTafsir, setOpenTafsir] = useState<number | null>(null);
  const [lockedMsg, setLockedMsg] = useState<null | "audio" | "tafsir" | "quranProgress">(null);
  const audio = useRef<HTMLAudioElement | null>(null);

  // Lompat ke ayat dari #ayat-N setelah data siap.
  useEffect(() => {
    if (!surah) return;
    const id = location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [surah]);

  // "Terakhir dibaca" mengikuti ayat yang sedang terlihat.
  useEffect(() => {
    if (!surah) return;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!v) return;
        const ayah = Number((v.target as HTMLElement).dataset.ayah);
        clearTimeout(t);
        t = setTimeout(() => {
          update((d) => {
            d.quran.lastRead = { surah: n, ayah, name: surah.namaLatin, at: Date.now() };
          });
        }, 1200);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    document.querySelectorAll("[data-ayah]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [surah, n]);

  useEffect(() => () => audio.current?.pause(), []);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-8 space-y-3" aria-busy="true">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-32 rounded-2xl bg-paper-2 animate-pulse" />
        ))}
      </div>
    );
  }
  if (error || !surah) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-8">
        <Empty title="Surah belum bisa dimuat">
          <p>{error}</p>
          <button className="btn-quiet" onClick={retry}>
            Coba lagi
          </button>
        </Empty>
      </div>
    );
  }

  const qariKeys = Object.keys(surah.ayat[0]?.audio ?? {});
  const qari = qariKeys.includes(s.qari) ? s.qari : qariKeys[0];

  const play = (ayah: number) => {
    if (!premium) return setLockedMsg("audio");
    const a = surah.ayat.find((x) => x.nomorAyat === ayah);
    const src = a?.audio?.[qari];
    if (!src) return;
    if (playing === ayah && audio.current && !audio.current.paused) {
      audio.current.pause();
      setPlaying(null);
      return;
    }
    audio.current?.pause();
    const el = new Audio(src);
    el.preload = "auto";
    audio.current = el;
    setPlaying(ayah);
    el.play().catch(() => setPlaying(null));
    el.onended = () => {
      const nextAyah = ayah + 1;
      if (nextAyah <= surah.jumlahAyat) {
        document.getElementById(`ayat-${nextAyah}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        play(nextAyah);
      } else setPlaying(null);
    };
  };

  const toggleTafsir = async (ayah: number) => {
    if (!premium || !session) return setLockedMsg("tafsir");
    if (openTafsir === ayah) return setOpenTafsir(null);
    setOpenTafsir(ayah);
    if (!tafsir) {
      try {
        setTafsirErr("");
        setTafsir(await fetchTafsir(n, session.access_token));
      } catch (e) {
        setTafsirErr((e as Error).message);
      }
    }
  };

  const bookmarked = (ayah: number) => data.quran.bookmarks.some((b) => b.surah === n && b.ayah === ayah);
  const toggleBookmark = (ayah: number) => {
    if (!premium) return setLockedMsg("quranProgress");
    update((d) => {
      const i = d.quran.bookmarks.findIndex((b) => b.surah === n && b.ayah === ayah);
      if (i >= 0) d.quran.bookmarks.splice(i, 1);
      else d.quran.bookmarks.unshift({ surah: n, ayah, name: surah.namaLatin, at: Date.now() });
    });
  };

  const markReadUpTo = (ayah: number) => {
    if (!premium) return setLockedMsg("quranProgress");
    update((d) => {
      if (!d.quran.khatam.startedAt) d.quran.khatam.startedAt = Date.now();
      let added = 0;
      for (let i = 1; i <= ayah; i++) {
        const k = `${n}:${i}`;
        if (!d.quran.khatam.read[k]) {
          d.quran.khatam.read[k] = true;
          added++;
        }
      }
      const key = appToday(d.settings, new Date());
      d.quran.readLog[key] = (d.quran.readLog[key] ?? 0) + added;
      const day = (d.tracker[key] ??= { fardh: {}, sunnah: {}, tilawah: 0, dzikir: false, sedekah: false, puasa: false });
      day.tilawah += added;
    });
  };
  const isRead = (ayah: number) => Boolean(data.quran.khatam.read[`${n}:${ayah}`]);

  const arabicSize = comfort ? s.arabicSize + 6 : s.arabicSize;

  return (
    <div className={comfort ? "bg-paper-2 min-h-dvh" : ""}>
      <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur border-b border-line">
        <div className="max-w-3xl mx-auto px-3 h-14 flex items-center gap-1">
          <Link href="/quran" className="grid place-items-center size-11 rounded-full hover:bg-paper-2" aria-label="Kembali ke daftar surah">
            <Icon name="back" />
          </Link>
          <p className="font-semibold flex-1 truncate">
            {surah.nomor}. {surah.namaLatin}
          </p>
          <button className="btn-quiet !min-h-10 !px-3 text-sm" aria-pressed={comfort} onClick={() => setComfort((c) => !c)}>
            {comfort ? "Mode biasa" : "Mode nyaman"}
          </button>
          <button className="grid place-items-center size-11 rounded-full hover:bg-paper-2" aria-expanded={showSettings} aria-label="Pengaturan tampilan" onClick={() => setShowSettings((v) => !v)}>
            <Icon name="gear" size={20} />
          </button>
        </div>
        {showSettings && (
          <div className="max-w-3xl mx-auto px-5 pb-4 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <label className="flex items-center gap-3">
              <span className="shrink-0">Ukuran Arab</span>
              <input
                type="range"
                min={22}
                max={48}
                value={s.arabicSize}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  update((d) => void (d.settings.arabicSize = v));
                  document.documentElement.style.setProperty("--arabic-size", `${v}px`);
                }}
                className="flex-1 accent-[var(--emerald)]"
              />
              <span className="tnum w-10 text-right">{s.arabicSize}px</span>
            </label>
            <div className="flex gap-2 flex-wrap">
              <button className="chip" aria-pressed={s.showLatin} onClick={() => update((d) => void (d.settings.showLatin = !d.settings.showLatin))}>
                Latin
              </button>
              <button className="chip" aria-pressed={s.showTranslation} onClick={() => update((d) => void (d.settings.showTranslation = !d.settings.showTranslation))}>
                Terjemahan
              </button>
            </div>
            {qariKeys.length > 0 && (
              <label className="flex items-center gap-3 sm:col-span-2">
                <span className="shrink-0">Qari</span>
                <select className="field !min-h-10" value={qari} onChange={(e) => update((d) => void (d.settings.qari = e.target.value))}>
                  {qariKeys.map((k) => (
                    <option key={k} value={k}>
                      {QARI_NAMES[k] ?? `Qari ${k}`}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}
      </header>

      <div className="max-w-3xl mx-auto px-5">
        <div className="py-8 text-center space-y-1">
          <p lang="ar" dir="rtl" className="font-arabic text-4xl">
            {surah.nama}
          </p>
          <p className="text-ink-2">
            {surah.arti} · {surah.jumlahAyat} ayat · {surah.tempatTurun}
          </p>
          {fatihah && (
            <p lang="ar" dir="rtl" className="arabic !text-center pt-4" style={{ fontSize: arabicSize }}>
              {fatihah.ayat[0].teksArab}
            </p>
          )}
        </div>

        {lockedMsg && (
          <div className="sticky top-16 z-20 mb-4">
            <div className="relative">
              <Locked feature={lockedMsg} signedIn={Boolean(user)} compact />
              <button className="absolute top-2 right-2 grid place-items-center size-10 rounded-full hover:bg-paper-2" aria-label="Tutup" onClick={() => setLockedMsg(null)}>
                <Icon name="x" size={18} />
              </button>
            </div>
          </div>
        )}

        <ol className="space-y-1 pb-10">
          {surah.ayat.map((a) => (
            <li key={a.nomorAyat} id={`ayat-${a.nomorAyat}`} data-ayah={a.nomorAyat} className={`scroll-mt-20 py-6 border-b border-line ${playing === a.nomorAyat ? "bg-brass/10 -mx-5 px-5 rounded-xl" : ""}`}>
              <div className="flex items-center gap-1 mb-3">
                <span className="text-sm font-semibold tnum text-ink-2 mr-auto">
                  {n}:{a.nomorAyat}
                  {hydrated && isRead(a.nomorAyat) && <span className="ml-2 text-sage font-medium">sudah dibaca</span>}
                </span>
                <AyahButton label={playing === a.nomorAyat ? "Jeda" : "Putar murottal"} icon={playing === a.nomorAyat ? "pause" : "play"} onClick={() => play(a.nomorAyat)} />
                <AyahButton label="Tafsir" text="Tafsir" onClick={() => toggleTafsir(a.nomorAyat)} pressed={openTafsir === a.nomorAyat} />
                <AyahButton label={bookmarked(a.nomorAyat) ? "Hapus bookmark" : "Bookmark ayat"} icon="bookmark" pressed={hydrated && bookmarked(a.nomorAyat)} onClick={() => toggleBookmark(a.nomorAyat)} />
                <AyahButton label="Tandai dibaca sampai ayat ini" icon="check" onClick={() => markReadUpTo(a.nomorAyat)} />
              </div>
              <p lang="ar" dir="rtl" className="arabic" style={{ fontSize: arabicSize }}>
                {a.teksArab} <span className="text-brass-ink">﴿{ARABIC_DIGITS(a.nomorAyat)}﴾</span>
              </p>
              {!comfort && s.showLatin && <p className="mt-3 text-ink-2 italic">{a.teksLatin}</p>}
              {!comfort && s.showTranslation && <p className="mt-2 max-w-[68ch]">{a.teksIndonesia}</p>}
              {openTafsir === a.nomorAyat && (
                <div className="mt-4 panel p-4 text-[0.95rem] leading-relaxed">
                  <p className="font-semibold mb-2">Tafsir Kemenag RI</p>
                  {tafsirErr ? (
                    <p className="text-danger">{tafsirErr}</p>
                  ) : !tafsir ? (
                    <p className="text-ink-2">Memuat tafsir…</p>
                  ) : (
                    <p className="whitespace-pre-line">{tafsir.tafsir.find((t) => t.ayat === a.nomorAyat)?.teks ?? "Tafsir untuk ayat ini tidak tersedia."}</p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>

        <nav className="flex justify-between gap-3 pb-6" aria-label="Surah lain">
          {n > 1 ? (
            <Link className="btn-quiet" href={`/quran/${n - 1}`}>
              <Icon name="back" size={18} /> Surah sebelumnya
            </Link>
          ) : (
            <span />
          )}
          {n < 114 && (
            <Link className="btn-quiet" href={`/quran/${n + 1}`}>
              Surah berikutnya <Icon name="chevron" size={18} />
            </Link>
          )}
        </nav>
        <p className="text-sm text-ink-2 pb-8">
          Sumber teks, terjemahan, dan tafsir: Kementerian Agama RI melalui API EQuran.id. Surah yang pernah dibuka tersimpan di perangkat dan bisa dibaca tanpa internet.
        </p>
      </div>
    </div>
  );
}

function AyahButton({ label, icon, text, onClick, pressed }: { label: string; icon?: string; text?: string; onClick: () => void; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={text ? undefined : label}
      aria-pressed={pressed}
      title={label}
      className={`grid place-items-center min-w-11 h-11 px-2 rounded-full text-ink-2 hover:bg-paper-2 hover:text-ink aria-pressed:text-brass-ink ${text ? "text-sm font-medium" : ""}`}
    >
      {icon ? <Icon name={icon} size={19} /> : text}
    </button>
  );
}
