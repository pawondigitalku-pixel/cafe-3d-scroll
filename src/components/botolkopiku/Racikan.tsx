"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BottleSlot from "./BottleSlot";
import { brand, racikan } from "@/data/content";
import { useBk } from "./store";

gsap.registerPlugin(ScrollTrigger);

// posisi kata bahan di sekitar botol (persen layar), bergantian kiri-kanan
const SPOTS = [
  "left-[4%] top-[24%] lg:left-[8%] lg:top-[30%]",
  "right-[4%] top-[46%] text-right lg:right-[8%] lg:top-[40%]",
  "left-[4%] top-[66%] lg:left-[12%] lg:top-[62%]",
];

/**
 * Racikan: section berhenti (pin) dan menyorot bahan satu per satu.
 * Nama bahan melingkari botol; bahan aktif tampil besar.
 */
export default function Racikan() {
  const { variant: v } = useBk();
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const ring = useRef<SVGGElement>(null);
  const steps = v.ingredients.length;
  const stepsRef = useRef(steps);
  useEffect(() => {
    stepsRef.current = steps;
  }, [steps]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // section dibuat lebih tinggi; isinya menempel (sticky) selama itu — tanpa pin, tanpa lompatan layout
      const sec = section.current!;
      sec.style.height = "calc(100svh + 180vh)";
      const st = ScrollTrigger.create({
        trigger: sec,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setActive(Math.min(stepsRef.current - 1, Math.floor(self.progress * stepsRef.current * 0.999))),
      });
      const spin = gsap.to(ring.current, { rotation: 120, svgOrigin: "0 0", ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      return () => {
        st.kill();
        spin.kill();
        sec.style.height = "";
      };
    });
    return () => mm.revert();
  }, []);

  const current = Math.min(active, steps - 1);
  const ringText = (v.ingredients.join(" ✦ ") + " ✦ ").repeat(steps > 2 ? 3 : 4);

  return (
    <section ref={section} id="racikan" aria-labelledby="racikan-title" className="relative bg-cream-card/60">
      <div className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden">
      <div className="mx-auto flex h-full max-w-[1400px] flex-col px-5 pt-20 sm:px-8 sm:pt-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/75 sm:text-sm">{racikan.eyebrow}</p>
        <h2 id="racikan-title" className="mt-2 max-w-[14ch] font-display text-[2rem] font-semibold leading-[1.02] tracking-tight sm:text-5xl">
          {racikan.title(steps)}
        </h2>
        <p className="mt-3 hidden max-w-sm text-cocoa/75 sm:block">{racikan.lede}</p>
      </div>

      {/* lingkaran nama bahan */}
      <svg aria-hidden viewBox="-300 -300 600 600" className="pointer-events-none absolute left-1/2 top-[54%] w-[min(92vw,74vh)] -translate-x-1/2 -translate-y-1/2">
        <g ref={ring}>
          <defs>
            <path id="racikan-ring" d="M0,-270 A270,270 0 1,1 -0.1,-270" />
          </defs>
          <text fontSize="17" fontWeight={600} letterSpacing="4" fill={brand.colors.brown} className="font-display uppercase" opacity="0.8">
            <textPath href="#racikan-ring">{ringText}</textPath>
          </text>
          <circle r="250" fill="none" stroke={brand.colors.brown} strokeOpacity="0.15" strokeDasharray="2 7" />
        </g>
      </svg>

      <BottleSlot variant={v.id} mode="front" className="pointer-events-none absolute left-1/2 top-[54%] h-[min(36vh,520px)] w-[40vw] max-w-[300px] sm:h-[min(52vh,520px)] -translate-x-1/2 -translate-y-1/2" />

      {/* kata bahan besar */}
      {v.ingredients.map((ing, i) => (
        <p
          key={v.id + ing}
          aria-hidden={i !== current}
          className={`absolute max-w-[44vw] font-display text-[clamp(1.6rem,6.5vw,5.5rem)] font-semibold uppercase leading-[0.95] tracking-tight transition-all duration-700 ${SPOTS[i % SPOTS.length]} ${i === current ? "opacity-100" : "scale-90 opacity-15"}`}
          style={{ color: i === current ? `color-mix(in srgb, ${v.accent} 75%, ${brand.colors.brown})` : brand.colors.brown }}
        >
          {ing}
        </p>
      ))}

      {/* tab bahan */}
      <ol className="absolute inset-x-0 bottom-5 mx-auto flex max-w-[1400px] justify-center gap-6 px-5 sm:bottom-8 sm:gap-12">
        {v.ingredients.map((ing, i) => (
          <li key={ing} className={`min-w-0 border-t-2 pt-2 text-center transition-colors ${i === current ? "border-cocoa" : "border-cocoa/15 text-cocoa/75"}`}>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em]">
              {String(i + 1).padStart(2, "0")} · {racikan.roles[i] ?? ""}
            </span>
            <span className="mt-0.5 block truncate font-semibold">{ing}</span>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
