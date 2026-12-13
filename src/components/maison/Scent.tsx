"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, View } from "@react-three/drei";
import { composition, featured, fragrances, scentWords } from "@/data/maison";
import { range, scroll } from "@/lib/store";
import { Bottle } from "./Bottle";
import { Studio } from "./Scene";
import { Art, CircleText } from "./ui";

gsap.registerPlugin(ScrollTrigger);
const f = fragrances.find((x) => x.id === featured.id)!;
const ease = (v: number) => v * v * (3 - 2 * v);

function SoloBottle({ which }: { which: "scent" | "composition" }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    const b = g.current;
    if (!b) return;
    const cam = state.camera as THREE.PerspectiveCamera;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
    const narrow = cam.aspect < 0.85;
    const t = state.clock.elapsedTime;
    const p = scroll[which];
    const s = (narrow ? 0.78 : 1) * Math.min(1.1, halfH / 2.4);
    if (which === "scent") {
      const end = ease(range(p, 0.86, 1));
      b.scale.setScalar(s * (0.95 + Math.sin(p * Math.PI) * 0.12));
      b.position.set(scroll.pointerX * 0.1, -0.05 - end * 0.15 + Math.sin(t * 0.9) * 0.05, 0);
      b.rotation.set(0.1 + Math.sin(p * 6) * 0.08, p * Math.PI * 3 + t * 0.15, Math.sin(p * 9) * 0.1);
    } else {
      b.scale.setScalar(s * 0.92);
      b.position.set(0, narrow ? 0.35 : 0, 0);
      b.rotation.set(0.12, p * Math.PI * 2 + t * 0.12, 0);
    }
  });
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={30} />
      <Studio />
      <Bottle ref={g} fragrance={f} />
    </>
  );
}

export function IntoTheScent() {
  const section = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const finale = useRef<HTMLHeadingElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState(0);

  useEffect(() => {
    const items = wordsRef.current!.querySelectorAll<HTMLElement>(".sw");
    const n = items.length;
    const st = ScrollTrigger.create({
      trigger: section.current!,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress;
        scroll.scent = p;
        const narrow = window.innerWidth < 768;
        items.forEach((el, i) => {
          const c = 0.06 + (i / (n - 1)) * 0.74;
          const t = (p - c) / 0.2; // -1..1 is its life
          const life = range(t, -1, 1);
          const op = Math.sin(life * Math.PI);
          const ang = i * 2.399 + 0.6; // golden-angle spread
          const rad = (narrow ? 22 : 18) + life * (narrow ? 26 : 30);
          const x = Math.cos(ang) * rad * (narrow ? 0.9 : 1.5);
          const y = Math.sin(ang) * rad * 0.9;
          const sc = 0.35 + Math.pow(life, 1.6) * 1.9;
          el.style.opacity = String(Math.max(0, op));
          el.style.transform = `translate(-50%,-50%) translate3d(${x}vw,${y}vh,0) scale(${sc})`;
          el.style.filter = life > 0.75 ? `blur(${(life - 0.75) * 12}px)` : "none";
        });
        if (counter.current) counter.current.textContent = String(Math.round(p * 100)).padStart(3, "0");
        const tr = p < 0.33 ? 0 : p < 0.6 ? 1 : 2;
        setTier((prev) => (prev === tr ? prev : tr));
        const fv = ease(range(p, 0.84, 0.96));
        if (finale.current) {
          finale.current.style.opacity = String(fv);
          finale.current.style.transform = `translate3d(0,${(1 - fv) * 30}px,0)`;
        }
        if (ringRef.current) ringRef.current.style.transform = `translate(-50%,-50%) scale(${0.7 + p * 0.5}) rotate(${p * 90}deg)`;
      },
    });
    return () => st.kill();
  }, []);

  const tones = ["dusk", "skin", "night", "atelier", "campaign"] as const;

  return (
    <section ref={section} id="scent" className="relative h-[420vh] bg-ivory" aria-label="Into the scent">
      <div className="sticky top-0 h-[100svh] overflow-hidden text-garnet">
        <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_50%,#fffaf2_0%,#f3ece2_60%,#e9d9c5_100%)]" />
        <div
          ref={ringRef}
          className="absolute left-1/2 top-1/2 aspect-square w-[min(80vw,80vh)] rounded-full border border-garnet/15"
          style={{ transform: "translate(-50%,-50%)" }}
          aria-hidden="true"
        >
          <div className="absolute inset-[8%] rounded-full border border-garnet/10" />
        </div>

        <h2
          ref={finale}
          className="absolute inset-x-0 top-[12%] z-[1] text-center font-serif text-[clamp(2.6rem,6vw,5.4rem)] font-semibold italic leading-none"
          style={{ opacity: 0 }}
        >
          Bottled dusk.
        </h2>

        <div ref={wordsRef} className="absolute inset-0" aria-hidden="true">
          {scentWords.map((w, i) => (
            <div key={w.word} className="sw absolute left-1/2 top-1/2 flex items-center gap-3 whitespace-nowrap will-change-transform" style={{ opacity: 0 }}>
              {i % 3 === 1 && (
                <span className="block h-14 w-11 overflow-hidden shadow-lg">
                  <Art tone={tones[i % tones.length]} />
                </span>
              )}
              <span className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] uppercase leading-none">{w.word}</span>
            </div>
          ))}
        </div>
        <p className="sr-only">Notes: {scentWords.map((w) => w.word).join(", ")}</p>

        <div className="absolute inset-x-4 bottom-5 z-[1] flex items-end justify-between md:inset-x-8 md:bottom-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em]">
            <span className="opacity-60">Into the scent — keep scrolling</span>
            <br />
            <span key={tier} className="hero-name mt-1 inline-block font-serif text-sm normal-case tracking-normal italic">
              {composition.tiers[tier].roman} — {composition.tiers[tier].label}
            </span>
          </p>
          <p className="font-serif text-2xl tabular-nums md:text-3xl">
            <span ref={counter}>000</span>
            <span className="text-sm opacity-50"> / 100</span>
          </p>
        </div>

        <View className="absolute inset-0">
          <SoloBottle which="scent" />
        </View>
      </div>
    </section>
  );
}

export function Composition() {
  const section = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState(0);
  const allNotes = composition.tiers.flatMap((t) => t.notes).join(" ✦ ") + " ✦ ";

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: section.current!,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress;
        scroll.composition = p;
        const tr = Math.min(2, Math.floor(p * 3));
        setTier((prev) => (prev === tr ? prev : tr));
        if (ring.current) ring.current.style.transform = `translate(-50%,-50%) rotate(${p * 240}deg)`;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={section} id="composition" className="relative h-[300vh] bg-ivory" aria-label="Composition">
      <div className="sticky top-0 h-[100svh] overflow-hidden text-garnet">
        <div className="absolute left-4 top-20 z-[1] md:left-8 md:top-24">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] opacity-60">The composition</p>
          <h2 className="leading-[0.95]">
            <span className="block font-display text-[clamp(1.8rem,3.6vw,3.2rem)]">{composition.title[0]}</span>
            <span className="block font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] italic text-garnet-soft">{composition.title[1]}</span>
          </h2>
        </div>

        <div
          ref={ring}
          className="absolute left-1/2 top-[44%] aspect-square w-[min(88vw,64vh)] text-garnet md:top-1/2"
          style={{ transform: "translate(-50%,-50%)" }}
          aria-hidden="true"
        >
          <CircleText text={allNotes.toUpperCase()} size={600} fontSize={20} className="h-full w-full font-display" />
        </div>

        {/* tiers: desktop columns */}
        {composition.tiers.map((t, i) => {
          const pos = ["md:left-8 md:top-[52%]", "md:right-8 md:top-[22%] md:text-right", "md:right-8 md:top-[58%] md:text-right"][i];
          const on = tier === i;
          return (
            <div
              key={t.key}
              className={`absolute hidden transition-all duration-700 md:block ${pos} ${on ? "opacity-100" : "opacity-35"}`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em]">
                {t.roman} — {t.label}
              </p>
              <ul className="mt-2 font-serif text-[clamp(1.2rem,1.8vw,1.7rem)] italic leading-tight">
                {t.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] opacity-60">{t.hint}</p>
            </div>
          );
        })}
        {/* mobile: active tier */}
        <div className="absolute inset-x-0 bottom-24 text-center md:hidden" aria-live="polite">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em]">
            {composition.tiers[tier].roman} — {composition.tiers[tier].label}
          </p>
          <p key={tier} className="hero-name mt-2 font-serif text-xl italic">
            {composition.tiers[tier].notes.join(" · ")}
          </p>
        </div>

        <div className="absolute inset-x-4 bottom-6 z-[1] mx-auto max-w-md md:inset-x-0 md:bottom-8">
          <div className="flex justify-between text-[10px] font-semibold uppercase tracking-[0.26em]">
            {composition.tiers.map((t, i) => (
              <span key={t.key} className={tier === i ? "opacity-100" : "opacity-40"}>
                {t.key}
              </span>
            ))}
          </div>
          <div className="mt-2 h-px bg-garnet/15">
            <div ref={bar} className="h-px origin-left bg-garnet" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>

        <View className="absolute inset-0">
          <SoloBottle which="composition" />
        </View>
      </div>
    </section>
  );
}
