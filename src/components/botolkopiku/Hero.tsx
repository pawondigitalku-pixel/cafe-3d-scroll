"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BottleSlot from "./BottleSlot";
import { brand, hero, variants } from "@/data/content";
import MiniBottle from "./MiniBottle";
import { useBk } from "./store";

gsap.registerPlugin(ScrollTrigger);

/** Tepi bergerigi seperti tutup botol (viewBox -500..500). */
function scallopPath(r = 486, bumps = 64, depth = 10) {
  const pts: string[] = [];
  const n = bumps * 8;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r - depth / 2 + (depth / 2) * Math.cos(a * bumps);
    pts.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}

function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      {dir === 1 ? <path d="M5 12h14m-6-6 6 6-6 6" /> : <path d="M19 12H5m6-6-6 6 6 6" />}
    </svg>
  );
}

export default function Hero() {
  const { variant, index, step, photos } = useBk();
  const section = useRef<HTMLElement>(null);
  const disc = useRef<SVGGElement>(null);
  const floats = useRef<HTMLDivElement>(null);
  const path = useMemo(() => scallopPath(), []);
  const ringText = hero.ring.repeat(3);
  const prev = variants[(index - 1 + variants.length) % variants.length];
  const next = variants[(index + 1) % variants.length];

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: section.current, start: "top top", end: "bottom top", scrub: 0.5 };
      gsap.to(disc.current, { rotation: 75, svgOrigin: "0 0", ease: "none", scrollTrigger: st });
      gsap.to(floats.current, { yPercent: -35, ease: "none", scrollTrigger: st });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      {/* lingkaran besar bergerigi (seperti tutup botol) dengan teks melingkar */}
      <svg
        aria-hidden
        viewBox="-500 -500 1000 1000"
        className="absolute left-1/2 top-[60%] w-[175vw] -translate-x-1/2 sm:w-[130vw] lg:top-[58%] lg:w-[min(112vw,1500px)]"
      >
        <g ref={disc}>
          <path d={path} fill={brand.colors.brown} />
          <defs>
            <path id="hero-ring" d="M0,-440 A440,440 0 1,1 -0.1,-440" />
          </defs>
          <text fill={brand.colors.cream} fontSize="22" fontWeight={600} letterSpacing="5" className="font-display uppercase">
            <textPath href="#hero-ring">{ringText}</textPath>
          </text>
          <circle r="414" fill="none" stroke={brand.colors.cream} strokeOpacity="0.25" strokeWidth="1.5" />
        </g>
      </svg>

      <div className="relative mx-auto flex h-full max-w-[1400px] flex-col px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 id="hero-title" className="max-w-[11ch] text-balance font-display text-[2.1rem] font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {hero.title}
            </h1>
            <p className="mt-3 hidden max-w-[30ch] text-pretty text-cocoa/75 sm:block">{brand.tagline}</p>
          </div>
          <ul className="hidden text-right text-xs font-bold uppercase tracking-[0.16em] text-cocoa/75 sm:block">
            {hero.edition.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>

        {/* botol tetangga (sebelum/sesudah) mengambang */}
        <div ref={floats} className="pointer-events-none absolute inset-0">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={`${hero.prev}: ${prev.name}`}
            className="pointer-events-auto absolute left-[4%] top-[44%] h-[20%] -rotate-[14deg] opacity-90 transition hover:-rotate-[8deg] hover:opacity-100 sm:left-[14%] lg:left-[22%] lg:h-[24%]"
          >
            <MiniBottle key={prev.id} v={prev} hasPhoto={photos[prev.id]} className="bk-rise h-full w-auto drop-shadow-[0_18px_20px_rgba(74,44,32,0.2)]" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={`${hero.next}: ${next.name}`}
            className="pointer-events-auto absolute right-[4%] top-[34%] h-[20%] rotate-[12deg] opacity-90 transition hover:rotate-[6deg] hover:opacity-100 sm:right-[14%] lg:right-[22%] lg:h-[24%]"
          >
            <MiniBottle key={next.id} v={next} hasPhoto={photos[next.id]} className="bk-rise h-full w-auto drop-shadow-[0_18px_20px_rgba(74,44,32,0.2)]" />
          </button>
        </div>

        <BottleSlot
          variant={variant.id}
          mode="spin"
          eager
          className="pointer-events-none absolute left-1/2 top-[31%] h-[33%] w-[60vw] max-w-[360px] -translate-x-1/2 sm:top-[15%] sm:h-[48%]"
        />

        {/* nama varian + panah, di atas lingkaran */}
        <div className="absolute inset-x-0 bottom-[4%] flex flex-col items-center px-5 text-center text-cream">
          <p className="text-xs font-bold tabular-nums tracking-[0.18em] text-cream/70">
            {String(index + 1).padStart(2, "0")} / {String(variants.length).padStart(2, "0")}
          </p>
          <div className="mt-2 flex items-center gap-3 sm:gap-6">
            <button type="button" onClick={() => step(-1)} aria-label={hero.prev} className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-cream/35 transition hover:border-cream hover:bg-cream hover:text-cocoa">
              <Arrow dir={-1} />
            </button>
            <h2 aria-live="polite" key={variant.id} className="bk-rise min-w-0 text-balance font-display text-[1.9rem] font-semibold leading-none tracking-tight sm:text-5xl lg:text-6xl">
              {variant.name}
            </h2>
            <button type="button" onClick={() => step(1)} aria-label={hero.next} className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-cream/35 transition hover:border-cream hover:bg-cream hover:text-cocoa">
              <Arrow dir={1} />
            </button>
          </div>
          {variant.tagline && (
            <p key={variant.id + "t"} className="bk-rise mt-2 font-semibold text-cream/80">
              “{variant.tagline}”
            </p>
          )}
          <a href="#varian" className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-cream/70 hover:text-cream">
            {hero.scrollHint} ↓
          </a>
        </div>
      </div>
    </section>
  );
}
