"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MiniBottle from "./MiniBottle";
import { brand, formatRupiah, koleksi, sizes, variants } from "@/data/content";
import { useBk } from "./store";

gsap.registerPlugin(ScrollTrigger);

const mid = sizes.indexOf("250 ml");
// dua putaran varian supaya dinding melengkung terisi penuh
const CARDS = [...variants, ...variants];
const STEP = 360 / CARDS.length;

/**
 * Koleksi: semua varian berjajar di dinding melengkung (dilihat dari dalam
 * silinder). Saat digulir, dinding berputar. Ketuk botol → lihat detailnya.
 */
export default function Koleksi() {
  const { select, index, photos } = useBk();
  const section = useRef<HTMLElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const band = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const el = drum.current;
    if (!el) return;
    // jari-jari dihitung supaya kartu berjajar rapat
    const radius = () => {
      const card = window.innerWidth < 640 ? 172 : 224;
      return Math.round(card / (2 * Math.sin(Math.PI / CARDS.length)));
    };
    const layout = (rot: number) => {
      el.style.setProperty("--r", radius() + "px");
      el.style.transform = `translateZ(var(--r)) rotateY(${rot}deg)`;
    };
    layout(0);
    const onResize = () => layout(Number(el.dataset.rot ?? 0));
    window.addEventListener("resize", onResize);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const sec = section.current!;
      sec.style.height = "calc(100svh + 200vh)";
      const obj = { rot: 0 };
      const t = gsap.to(obj, {
        rot: -180,
        ease: "none",
        onUpdate: () => {
          el.dataset.rot = String(obj.rot);
          layout(obj.rot);
        },
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      const b = gsap.fromTo(band.current, { attr: { startOffset: "0%" } }, { attr: { startOffset: "-50%" }, ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      return () => {
        t.scrollTrigger?.kill();
        t.kill();
        b.kill();
        sec.style.height = "";
      };
    });
    return () => {
      window.removeEventListener("resize", onResize);
      mm.revert();
    };
  }, []);

  return (
    <section ref={section} id="koleksi" aria-labelledby="koleksi-title" className="relative">
      <div className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden">
      <div className="relative z-10 mx-auto flex max-w-[1400px] items-end justify-between gap-6 px-5 pt-20 sm:px-8 sm:pt-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/75 sm:text-sm">{koleksi.eyebrow}</p>
          <h2 id="koleksi-title" className="mt-2 font-display text-[2.4rem] font-semibold uppercase leading-none tracking-tight sm:text-6xl lg:text-7xl">
            {koleksi.title}
          </h2>
        </div>
        <p className="hidden max-w-[22ch] text-right text-sm font-semibold text-cocoa/75 sm:block">{koleksi.hint}</p>
      </div>

      {/* dinding melengkung */}
      <div className="absolute inset-x-0 top-[24%] h-[52%] [perspective:1100px] sm:top-[26%] sm:[perspective:1600px]">
        <div ref={drum} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
          {CARDS.map((v, k) => {
            const i = k % variants.length;
            const copy = k >= variants.length;
            return (
            <a
              key={k}
              href="#varian"
              onClick={() => select(i)}
              aria-label={v.name}
              aria-hidden={copy || undefined}
              tabIndex={copy ? -1 : undefined}
              className={`group absolute -left-[78px] -top-[150px] flex h-[300px] w-[156px] flex-col items-center rounded-[1.5rem] border-2 bg-white/70 p-3 text-center backdrop-blur-sm transition-colors [backface-visibility:hidden] sm:-left-[100px] sm:-top-[190px] sm:h-[380px] sm:w-[200px] ${i === index ? "border-cocoa" : "border-transparent hover:border-cocoa/30"}`}
              style={{ transform: `rotateY(${k * STEP}deg) translateZ(calc(var(--r) * -1))` }}
            >
              <div className="relative w-full flex-1 rounded-2xl" style={{ background: `color-mix(in srgb, ${v.accent} 12%, ${brand.colors.cream})` }}>
                <MiniBottle v={v} hasPhoto={photos[v.id]} className="absolute inset-x-0 bottom-2 mx-auto h-[86%] transition-transform duration-500 group-hover:-translate-y-2" />
              </div>
              <p className="mt-3 font-display text-base font-semibold leading-tight sm:text-lg">{v.name}</p>
              <p className="mt-1 text-xs font-semibold text-cocoa/75">
                {formatRupiah(v.prices[mid])} / {sizes[mid]}
              </p>
            </a>
            );
          })}
        </div>
      </div>

      {/* pita teks melengkung */}
      <svg aria-hidden viewBox="0 0 1200 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[3%] h-[16%] w-full">
        <defs>
          <path id="koleksi-band" d="M-50,40 Q600,170 1250,40" />
        </defs>
        <text fontSize="30" fontWeight={600} fill={brand.colors.brown} className="font-display">
          <textPath ref={band} href="#koleksi-band" startOffset="0%">
            {koleksi.band.repeat(4)}
          </textPath>
        </text>
      </svg>
      </div>
    </section>
  );
}
