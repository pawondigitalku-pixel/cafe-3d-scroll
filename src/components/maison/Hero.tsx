"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, View } from "@react-three/drei";
import { brand, fragrances, heroIds } from "@/data/maison";
import { prefersReducedMotion, scroll, useUI } from "@/lib/store";
import { Bottle } from "./Bottle";
import { Studio } from "./Scene";
import { Sunburst } from "./ui";
import { scrollToTarget } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const heroList = heroIds.map((id) => fragrances.find((f) => f.id === id)!);
const floaters = ["bois-flotte", "neroli-sel", "iris-poudre", "santal-lune"].map(
  (id) => fragrances.find((f) => f.id === id)!,
);
// [x as fraction of half-width, y as fraction of half-height, z, scale, tilt]
const FLOAT_LAYOUT = [
  [-0.74, 0.2, -1.5, 0.5, 0.35],
  [0.8, 0.52, -2.2, 0.46, -0.3],
  [-0.64, -0.45, 0.6, 0.42, -0.5],
  [0.68, -0.32, 0.2, 0.5, 0.45],
] as const;

// phones: two bottles at the sides, clear of the copy and the badge
const FLOAT_NARROW = [
  [-0.86, 0.06, -1.5, 0.36, 0.35],
  [0.88, 0.3, -2.2, 0.34, -0.3],
] as const;

const activeFromProgress = (p: number) => Math.min(heroList.length - 1, Math.floor(p * heroList.length * 0.9999));

function HeroScene() {
  const mains = useRef<(THREE.Group | null)[]>([]);
  const floats = useRef<(THREE.Group | null)[]>([]);
  const presence = useRef(heroList.map(() => 0));
  const intro = useRef({ v: 0 });
  const ready = useUI("ready");

  useEffect(() => {
    if (!ready) return;
    gsap.to(intro.current, { v: 1, duration: prefersReducedMotion() ? 0.1 : 2.2, ease: "expo.out", delay: 0.15 });
  }, [ready]);

  useFrame((state, dt) => {
    const cam = state.camera as THREE.PerspectiveCamera;
    const aspect = cam.aspect;
    const dist = cam.position.z;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * dist;
    const halfW = halfH * aspect;
    const narrow = aspect < 0.85;
    const t = state.clock.elapsedTime;
    const k = 1 - Math.exp(-dt * 5);
    const iv = intro.current.v;
    const active = activeFromProgress(scroll.hero);
    const px = scroll.pointerX;
    const py = scroll.pointerY;
    const exit = THREE.MathUtils.smoothstep(scroll.hero, 0.92, 1);

    heroList.forEach((_, i) => {
      const g = mains.current[i];
      if (!g) return;
      const target = i === active ? iv : 0;
      presence.current[i] += (target - presence.current[i]) * k;
      const p = presence.current[i];
      const e = p * p * (3 - 2 * p);
      const base = (narrow ? 0.7 : 0.86) * Math.min(1, halfH / 2.6);
      g.visible = p > 0.002;
      g.scale.setScalar(base * (0.35 + 0.65 * e));
      g.position.set(px * 0.12, (narrow ? 0.2 : 0.42) + (1 - e) * -1.2 + Math.sin(t * 1.1) * 0.06 + exit * 0.6, (1 - e) * -2);
      g.rotation.set(-py * 0.08 + 0.06, t * 0.35 + (1 - e) * Math.PI * 1.4 + px * 0.25, Math.sin(t * 0.7) * 0.03);
    });

    floaters.forEach((_, i) => {
      const g = floats.current[i];
      if (!g) return;
      const layout = narrow ? FLOAT_NARROW[i] : FLOAT_LAYOUT[i];
      g.visible = !!layout;
      if (!layout) return;
      const [fx, fy, fz, fs, tilt] = layout;
      const xFrac = fx;
      const from = Math.sign(fx) * halfW * 0.8;
      const ex = THREE.MathUtils.smoothstep(iv, i * 0.08, 0.6 + i * 0.08);
      g.position.set(
        xFrac * halfW + (1 - ex) * from + px * (0.25 + i * 0.05),
        fy * halfH + Math.sin(t * 0.8 + i * 1.7) * 0.12 - py * 0.15 + scroll.hero * (fy > 0 ? 1.2 : -1.2),
        fz,
      );
      g.scale.setScalar(fs * (0.2 + 0.8 * ex));
      g.rotation.set(0.15, t * (0.2 + i * 0.04) + i, tilt + Math.sin(t * 0.5 + i) * 0.06);
    });
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={32} />
      <Studio />
      {heroList.map((f, i) => (
        <Bottle key={f.id} fragrance={f} ref={(el) => void (mains.current[i] = el)} visible={false} />
      ))}
      {floaters.map((f, i) => (
        <Bottle key={f.id} fragrance={f} ref={(el) => void (floats.current[i] = el)} scale={0} />
      ))}
    </>
  );
}

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const badge = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const ready = useUI("ready");
  const f = heroList[active];

  useEffect(() => {
    const el = section.current!;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        scroll.hero = self.progress;
        const a = activeFromProgress(self.progress);
        setActive((prev) => (prev === a ? prev : a));
        if (badge.current) gsap.set(badge.current, { rotate: self.progress * 220 });
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!ready || !copy.current) return;
    const q = gsap.utils.selector(copy.current);
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(q(".h-in"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: "power3.out" });
    tl.fromTo(
      badge.current,
      { yPercent: 40, opacity: 0, scale: 0.85 },
      { yPercent: 0, opacity: 1, scale: 1, duration: 1.6, ease: "expo.out" },
      0,
    );
  }, [ready]);

  const goTo = (i: number) => {
    const el = section.current!;
    const total = el.offsetHeight - window.innerHeight;
    const y = el.offsetTop + total * ((Math.max(0, Math.min(heroList.length - 1, i)) + 0.5) / heroList.length);
    scrollToTarget(y);
  };

  const names = useMemo(() => heroList.map((h) => h.name), []);

  return (
    <section ref={section} id="hero" className="relative h-[400vh] bg-ivory" aria-label="Collection N°1">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_42%,#fbf6ee_0%,#f3ece2_55%,#ead9c6_100%)]" />

        <div ref={copy} className="relative z-[1] h-full text-garnet">
          <div className="h-in absolute left-4 top-20 max-w-[15rem] md:left-8 md:top-24" style={{ opacity: 0 }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] opacity-70">{brand.collection}</p>
            <p className="mt-2 font-serif text-[15px] leading-snug">
              Ten extraits distilled
              <br />
              from <em>resin, smoke &amp; skin.</em>
            </p>
          </div>
          <p
            className="h-in absolute right-4 top-20 text-right text-[10px] font-semibold uppercase tracking-[0.26em] opacity-70 md:right-8 md:top-24"
            style={{ opacity: 0 }}
          >
            Uzès — France
          </p>

          {/* Sunburst */}
          <div
            ref={badge}
            className="pointer-events-none absolute left-1/2 top-[62%] aspect-square w-[min(150vw,1050px)] -translate-x-1/2 md:top-[58%] md:w-[min(92vw,1050px)]"
            style={{ opacity: 0 }}
          >
            <Sunburst text={brand.badgeText} className="h-full w-full animate-[spin_90s_linear_infinite]" />
          </div>

          {/* Name */}
          <div className="absolute inset-x-0 bottom-[13%] text-center text-ivory md:bottom-[11%]" aria-live="polite">
            <p className="h-in text-[10px] font-semibold uppercase tracking-[0.3em] text-brass" style={{ opacity: 0 }}>
              N° {f.no} — {f.family}
            </p>
            <h1 key={f.id} className="hero-name mt-2 font-serif text-[clamp(2.6rem,6vw,4.8rem)] italic leading-none">
              {f.name}
            </h1>
            <span className="sr-only">Collection: {names.join(", ")}</span>
          </div>

          {/* Controls */}
          <div className="h-in absolute inset-x-0 bottom-5 flex items-center justify-center gap-6 text-ivory md:bottom-7" style={{ opacity: 0 }}>
            <button
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Previous extrait"
              className="grid h-9 w-9 place-items-center rounded-full border border-ivory/40 transition hover:bg-ivory hover:text-garnet disabled:opacity-30"
            >
              ←
            </button>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll to discover</span>
            <button
              onClick={() => goTo(active + 1)}
              disabled={active === heroList.length - 1}
              aria-label="Next extrait"
              className="grid h-9 w-9 place-items-center rounded-full border border-ivory/40 transition hover:bg-ivory hover:text-garnet disabled:opacity-30"
            >
              →
            </button>
          </div>
          <p className="h-in absolute bottom-6 right-4 font-serif text-sm tabular-nums md:right-8" style={{ opacity: 0 }}>
            0{active + 1} <span className="opacity-50">/ 0{heroList.length}</span>
          </p>
        </div>

        <View className="absolute inset-0">
          <HeroScene />
        </View>
      </div>
    </section>
  );
}

