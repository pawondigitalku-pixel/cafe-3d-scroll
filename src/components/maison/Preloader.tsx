"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { brand } from "@/data/maison";
import { prefersReducedMotion, setUI } from "@/lib/store";
import { BottleGlyph } from "./ui";

/**
 * Counts 0 → 100 while fonts load and the canvas warms up, then lifts away
 * like a curtain and releases the page (setUI ready → Lenis starts).
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const counter = { v: 0 };
    let fontsDone = false;
    document.fonts?.ready.then(() => (fontsDone = true));
    const minTime = reduced ? 0.3 : 2.2;

    const tl = gsap.timeline();
    tl.to(counter, {
      v: 86,
      duration: minTime,
      ease: "power2.inOut",
      onUpdate: () => setN(Math.round(counter.v)),
    });
    tl.call(() => {
      const finish = () =>
        gsap.to(counter, {
          v: 100,
          duration: 0.5,
          ease: "power1.out",
          onUpdate: () => setN(Math.round(counter.v)),
          onComplete: exit,
        });
      if (fontsDone) finish();
      else document.fonts.ready.then(finish);
    });

    function exit() {
      const el = root.current;
      if (!el) return;
      const out = gsap.timeline({
        onComplete: () => setGone(true),
      });
      out.to(el.querySelectorAll(".pl-fade"), { opacity: 0, y: -16, duration: 0.5, stagger: 0.05, ease: "power2.in" });
      out.to(el, { clipPath: "inset(0 0 100% 0)", duration: reduced ? 0.2 : 1.1, ease: "expo.inOut" }, "-=0.1");
      out.call(() => setUI({ ready: true }), [], "-=0.55");
    }
    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-ivory text-garnet"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-live="polite"
      aria-label={`Loading ${n}%`}
    >
      <div className="pl-fade flex flex-col items-center">
        <BottleGlyph className="mb-4 h-14 w-12" />
        <div className="font-display text-[clamp(2.6rem,7vw,5rem)] leading-none tracking-[0.02em]">{brand.name}</div>
        <div className="mt-2 font-serif text-sm italic opacity-80">{brand.tagline}</div>
      </div>
      <div className="pl-fade absolute bottom-6 left-6 text-[10px] uppercase leading-relaxed tracking-[0.25em] opacity-70 md:bottom-10 md:left-10">
        Composed at dusk
        <br />
        Ten extraits — {brand.collection}
      </div>
      <div className="pl-fade absolute bottom-3 right-6 font-serif text-[clamp(3.5rem,9vw,7.5rem)] leading-none tabular-nums md:bottom-6 md:right-10">
        {n}
      </div>
    </div>
  );
}
