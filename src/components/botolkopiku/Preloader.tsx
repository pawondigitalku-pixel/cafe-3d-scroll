"use client";

import { useEffect, useRef, useState } from "react";
import { brand, intro } from "@/data/content";

/** Layar pembuka: nama brand + hitungan 0–100, lalu terbuka ke atas. */
export default function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const dur = reduce ? 0 : 1500;
    const tick = (t: number) => {
      const p = dur ? Math.min(1, (t - start) / dur) : 1;
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else
        document.fonts.ready.then(() => {
          setDone(true);
          setTimeout(() => setGone(true), reduce ? 0 : 900);
        });
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  if (gone) return null;
  return (
    <>
    <noscript>
      <style>{`.preloader{display:none}`}</style>
    </noscript>
    <div
      aria-hidden
      className={`preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream transition-transform duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)] ${done ? "-translate-y-full" : ""}`}
    >
      <p className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">{brand.name}</p>
      <p className="mt-2 text-sm font-semibold text-cocoa/60">{intro.sub}</p>
      <div className="absolute inset-x-5 bottom-6 flex items-end justify-between sm:inset-x-8 sm:bottom-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/60">{intro.label}</p>
        <p className="font-display text-6xl font-semibold tabular-nums leading-none sm:text-8xl">{String(n).padStart(3, "0")}</p>
      </div>
    </div>
    </>
  );
}
