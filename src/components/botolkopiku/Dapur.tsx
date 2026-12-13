"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { dapur } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

type VideoPanel = Extract<(typeof dapur.panels)[number], { type: "video" }>;

function PanelVideo({ p }: { p: VideoPanel }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <video ref={ref} src={p.src} poster={p.poster} muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="absolute inset-0 h-full w-full object-cover" />
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          if (v.paused) v.play().catch(() => {});
          else v.pause();
        }}
        className="absolute right-4 top-4 z-10 rounded-full bg-cream/90 px-4 py-2 text-sm font-bold text-cocoa backdrop-blur transition hover:bg-cream"
      >
        {playing ? dapur.videoLabel.pause : dapur.videoLabel.play}
      </button>
    </>
  );
}

/** Dapur: section berhenti (pin) dan panel foto/video asli bergeser ke samping. */
export default function Dapur() {
  const section = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sec = section.current;
    const sc = scroller.current;
    const tr = track.current;
    if (!sec || !sc || !tr) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      sc.style.overflowX = "visible";
      const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      // tinggi section = 1 layar + jarak geser; isinya sticky (tanpa pin → tidak ada lompatan layout)
      const setH = () => (sec.style.height = `calc(100svh + ${dist()}px)`);
      setH();
      ScrollTrigger.addEventListener("refreshInit", setH);
      const t = gsap.to(tr, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      // teks besar di tiap panel bergeser sedikit lebih lambat (paralaks)
      const texts = gsap.utils.toArray<HTMLElement>("[data-parallax]", tr).map((el) =>
        gsap.fromTo(el, { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: el, containerAnimation: t, start: "left right", end: "right left", scrub: true } }),
      );
      return () => {
        texts.forEach((x) => x.kill());
        t.scrollTrigger?.kill();
        t.kill();
        gsap.set(tr, { clearProps: "all" });
        ScrollTrigger.removeEventListener("refreshInit", setH);
        sec.style.height = "";
        sc.style.overflowX = "";
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="dapur" aria-labelledby="dapur-title" className="relative overflow-x-clip bg-cocoa text-cream">
      <div ref={scroller} className="sticky top-0 flex h-[100svh] min-h-[600px] snap-x snap-mandatory items-center overflow-x-auto">
        <ul ref={track} className="flex h-[min(72svh,640px)] items-stretch gap-4 px-5 sm:gap-6 sm:px-8 lg:px-[6vw]">
          <li className="flex w-[min(84vw,520px)] shrink-0 snap-start flex-col justify-end pb-4 pr-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/70 sm:text-sm">{dapur.eyebrow}</p>
            <h2 id="dapur-title" className="mt-3 font-display text-[3rem] font-semibold uppercase leading-[0.92] tracking-tight sm:text-7xl">
              {dapur.title}
            </h2>
            <p className="mt-5 max-w-sm text-pretty text-cream/75 sm:text-lg">{dapur.lede}</p>
          </li>
          {dapur.panels.map((p) => (
            <li
              key={p.src}
              className="relative shrink-0 snap-center overflow-hidden rounded-[1.75rem] bg-cream/10"
              style={{ width: `min(90vw, calc(min(72svh, 640px) * ${p.type === "video" ? 1.6 : p.width / p.height > 0.9 ? 1 : 0.75}))` }}
            >
              {p.type === "video" ? (
                <PanelVideo p={p} />
              ) : (
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 45vw, 90vw" className="object-cover" />
              )}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
              <p data-parallax className="absolute bottom-5 left-5 right-5 font-display text-2xl font-semibold leading-none sm:bottom-8 sm:text-3xl lg:text-5xl sm:left-8">
                {p.big}
              </p>
            </li>
          ))}
          <li aria-hidden className="w-[2vw] shrink-0" />
        </ul>
      </div>
    </section>
  );
}
