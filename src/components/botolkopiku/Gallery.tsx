"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gallerySection } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

function GalleryVideo({ item }: { item: Extract<(typeof gallerySection.items)[number], { type: "video" }> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // hanya putar saat terlihat
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          if (v.paused) v.play().catch(() => {});
          else v.pause();
        }}
        className="absolute right-4 top-4 rounded-full bg-cream/90 px-4 py-2 text-sm font-bold text-cocoa backdrop-blur transition hover:bg-cream"
      >
        {playing ? gallerySection.videoLabel.pause : gallerySection.videoLabel.play}
      </button>
    </>
  );
}

/**
 * Galeri: saat digulir, section berhenti (pin) dan kartu bergeser ke samping
 * dengan lengkung 3D. Tanpa animasi (reduced motion) → geser horizontal biasa.
 */
export default function Gallery() {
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
      const cards = Array.from(tr.querySelectorAll<HTMLElement>("[data-card]"));
      const curve = () => {
        const vw = window.innerWidth;
        const amt = vw < 640 ? 0.35 : 1;
        for (const c of cards) {
          const r = c.getBoundingClientRect();
          const d = gsap.utils.clamp(-1.4, 1.4, (r.left + r.width / 2 - vw / 2) / vw);
          gsap.set(c, { rotateY: d * -28 * amt, z: -Math.abs(d) * 160 * amt, y: Math.abs(d) * 30 * amt, transformOrigin: "50% 50%" });
        }
      };
      const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      const tween = gsap.to(tr, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
        onUpdate: curve,
      });
      curve();
      window.addEventListener("resize", curve);
      return () => {
        window.removeEventListener("resize", curve);
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set([tr, ...cards], { clearProps: "all" });
        sc.style.overflowX = "";
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="galeri" aria-labelledby="galeri-title" className="relative overflow-hidden">
      <div ref={scroller} className="flex min-h-dvh snap-x snap-mandatory items-center overflow-x-auto py-20 [perspective:1400px]">
        <ul ref={track} className="flex items-center gap-5 px-5 sm:gap-8 sm:px-8 lg:px-[8vw] [transform-style:preserve-3d]">
          <li className="w-[min(82vw,440px)] shrink-0 snap-start pr-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/60 sm:text-sm">{gallerySection.eyebrow}</p>
            <h2 id="galeri-title" className="mt-3 text-balance font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              {gallerySection.title}
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-cocoa/75 sm:text-lg">{gallerySection.lede}</p>
          </li>
          {gallerySection.items.map((item) => (
            <li key={item.src} data-card className="shrink-0 snap-center will-change-transform">
              <figure>
                <div
                  className="relative h-[min(58vh,560px)] overflow-hidden rounded-[1.75rem] bg-cream-card shadow-[0_30px_60px_-30px_rgba(74,44,32,0.45)] sm:rounded-[2.25rem]"
                  style={{ aspectRatio: `${item.width} / ${item.height}`, maxWidth: "88vw" }}
                >
                  {item.type === "video" ? (
                    <GalleryVideo item={item} />
                  ) : (
                    <Image src={item.src} alt={item.alt} fill sizes="(min-width: 640px) 40vw, 80vw" className="object-cover" />
                  )}
                </div>
                <figcaption className="mt-3 font-display text-lg font-semibold">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
          <li aria-hidden className="w-[2vw] shrink-0" />
        </ul>
      </div>
    </section>
  );
}
