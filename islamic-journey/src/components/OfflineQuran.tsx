"use client";

import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "./ui";

const CACHE = "ij-quran"; // sama dengan public/sw.js
const TOTAL = 114;

async function cachedSurahs(): Promise<Set<number>> {
  const out = new Set<number>();
  if (!("caches" in window)) return out;
  const keys = await (await caches.open(CACHE)).keys();
  for (const k of keys) {
    const m = new URL(k.url).pathname.match(/^\/api\/quran\/surat\/(\d+)$/);
    if (m) out.add(Number(m[1]));
  }
  return out;
}

/**
 * Mengunduh semua surah ke cache service worker agar bisa dibaca tanpa internet.
 * Teks disimpan apa adanya dari sumber; audio tidak ikut diunduh.
 */
export function OfflineQuran() {
  const [have, setHave] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const stop = useRef(false);
  const [swReady, setSwReady] = useState(true);

  useEffect(() => {
    let alive = true;
    cachedSurahs().then(
      (s) => {
        if (!alive) return;
        setHave(s.size);
        setSwReady(Boolean(navigator.serviceWorker?.controller));
      },
      () => alive && setHave(0),
    );
    return () => {
      alive = false;
    };
  }, []);

  const download = async () => {
    setError("");
    setRunning(true);
    stop.current = false;
    const done = await cachedSurahs();
    let failed = 0;
    for (let n = 1; n <= TOTAL && !stop.current; n++) {
      if (done.has(n)) continue;
      try {
        const res = await fetch(`/api/quran/surat/${n}`);
        if (!res.ok) throw new Error(String(res.status));
        await res.arrayBuffer();
        done.add(n);
        setHave(done.size);
      } catch {
        failed++;
        if (!navigator.onLine || failed >= 3) {
          setError(navigator.onLine ? "Sumber Al-Qur'an sedang bermasalah. Coba lagi nanti; surah yang sudah terunduh tetap tersimpan." : "Koneksi terputus. Lanjutkan saat kembali daring.");
          break;
        }
      }
    }
    setHave((await cachedSurahs()).size);
    setRunning(false);
  };

  const complete = have === TOTAL;
  return (
    <div className="panel p-5 space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-semibold">Baca tanpa internet</h2>
        <span className="text-sm text-ink-2 tnum">{have ?? "–"} / {TOTAL} surah</span>
      </div>
      <ProgressBar value={(have ?? 0) / TOTAL} label="Surah tersimpan di perangkat" />
      {!swReady ? (
        <p className="text-sm text-ink-2">Pasang atau muat ulang aplikasi sekali agar penyimpanan luring aktif.</p>
      ) : complete ? (
        <p className="text-sm text-ink-2">Seluruh teks dan terjemahan tersimpan. Audio murottal dan tafsir tetap memerlukan internet.</p>
      ) : (
        <>
          <p className="text-sm text-ink-2">Simpan teks Arab, latin, dan terjemahan seluruh surah. Audio tidak ikut diunduh.</p>
          {running ? (
            <button className="btn-quiet" onClick={() => (stop.current = true)}>Hentikan</button>
          ) : (
            <button className="btn-primary inline-flex" onClick={download}>{have ? "Lanjutkan unduhan" : "Unduh semua surah"}</button>
          )}
        </>
      )}
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
    </div>
  );
}
