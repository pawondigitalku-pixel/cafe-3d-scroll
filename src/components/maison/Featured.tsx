"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, View } from "@react-three/drei";
import { featured, fragrances } from "@/data/maison";
import { range, scroll, setUI, uiStore } from "@/lib/store";
import { Bottle } from "./Bottle";
import { Studio } from "./Scene";
import { Art } from "./ui";

gsap.registerPlugin(ScrollTrigger);
const f = fragrances.find((x) => x.id === featured.id)!;
const ease = (v: number) => v * v * (3 - 2 * v);

function FeaturedScene() {
  const g = useRef<THREE.Group>(null);
  useFrame((state) => {
    const b = g.current;
    if (!b) return;
    const cam = state.camera as THREE.PerspectiveCamera;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
    const halfW = halfH * cam.aspect;
    const narrow = cam.aspect < 0.85;
    const p = scroll.featured;
    const t = state.clock.elapsedTime;
    const move = ease(range(p, 0.22, 0.5));
    const spin = range(p, 0, 0.5) * Math.PI * 2;
    const s = (narrow ? 0.85 : 1.25) * Math.min(1.1, halfH / 2.4);
    b.scale.setScalar(s * (1 - move * (narrow ? 0.38 : 0.14)));
    if (narrow) b.position.set(0, -0.15 + move * halfH * 0.56, 0);
    else b.position.set(move * halfW * 0.3, -0.1 + Math.sin(t) * 0.05, 0);
    b.rotation.set(0.12 + scroll.pointerY * -0.06, spin + t * 0.25 + scroll.pointerX * 0.3, Math.sin(t * 0.6) * 0.06 - move * 0.12);
  });
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={30} />
      <Studio />
      <Bottle ref={g} fragrance={f} />
    </>
  );
}

export default function Featured() {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const specs = useRef<HTMLDivElement>(null);
  const buy = useRef<HTMLDivElement>(null);
  const portraits = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<"50" | "100">("100");
  const [added, setAdded] = useState(false);
  const words = featured.story.split(" ");

  useEffect(() => {
    const letters = title.current!.querySelectorAll<HTMLElement>(".ltr");
    const wordEls = story.current!.querySelectorAll<HTMLElement>(".w");
    const cards = portraits.current!.querySelectorAll<HTMLElement>(".pc");
    const st = ScrollTrigger.create({
      trigger: section.current!,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress;
        scroll.featured = p;
        // giant title: letters rise in, then the word drifts up and fades
        letters.forEach((l, i) => {
          const v = ease(range(p, 0.0 + i * 0.012, 0.14 + i * 0.012));
          l.style.transform = `translate3d(0,${(1 - v) * 110}%,0)`;
        });
        const out = range(p, 0.3, 0.48);
        title.current!.style.opacity = String(1 - out * 0.88);
        title.current!.style.transform = `translate3d(0,${-out * 8}vh,0)`;
        // story: word by word
        const sp = range(p, 0.34, 0.62);
        wordEls.forEach((w, i) => {
          const v = range(sp * wordEls.length - i, 0, 1.5);
          w.style.opacity = String(0.12 + v * 0.88);
        });
        story.current!.style.opacity = String(range(p, 0.3, 0.36));
        const sv = ease(range(p, 0.6, 0.72));
        specs.current!.style.opacity = String(sv);
        specs.current!.style.transform = `translate3d(0,${(1 - sv) * 24}px,0)`;
        const bv = ease(range(p, 0.68, 0.8));
        buy.current!.style.opacity = String(bv);
        buy.current!.style.transform = `translate3d(0,${(1 - bv) * 24}px,0)`;
        buy.current!.style.pointerEvents = bv > 0.5 ? "auto" : "none";
        cards.forEach((c, i) => {
          const cv = ease(range(p, 0.42 + i * 0.08, 0.6 + i * 0.08));
          c.style.opacity = String(cv);
          c.style.transform = `translate3d(0,${(1 - cv) * 60 - p * 40 * (i + 1)}px,0) rotate(${i ? 4 : -5}deg)`;
        });
      },
    });
    return () => st.kill();
  }, []);

  const addToBag = () => {
    setUI({ bag: uiStore.get().bag + 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section ref={section} id="featured" className="relative h-[380vh] bg-ivory" aria-label={`${f.name} — the story`}>
      <div className="sticky top-0 h-[100svh] overflow-hidden text-garnet">
        {/* warm clouds */}
        <div className="clouds absolute inset-0" aria-hidden="true" />

        <div ref={title} className="absolute inset-x-0 top-[14%] px-3 md:top-[10%] md:px-8" aria-hidden="true">
          <div className="flex overflow-hidden font-display text-[clamp(4.5rem,21vw,22rem)] leading-[0.86] tracking-[-0.01em] text-garnet/80">
            {featured.title.split("").map((ch, i) => (
              <span key={i} className="ltr inline-block will-change-transform" style={{ transform: "translate3d(0,110%,0)" }}>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </div>
        </div>
        <h2 className="sr-only">{f.name}</h2>

        <div
          ref={story}
          className="absolute inset-x-5 bottom-[34%] md:inset-x-auto md:bottom-auto md:left-[7%] md:top-[26%] md:w-[38%]"
          style={{ opacity: 0 }}
        >
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] opacity-70">{featured.eyebrow}</p>
          <p className="font-serif text-[clamp(1.35rem,2.4vw,2.2rem)] leading-[1.2]">
            {words.map((w, i) => (
              <span key={i} className="w" style={{ opacity: 0.12 }}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        <div
          ref={specs}
          className="absolute inset-x-5 bottom-[19%] grid grid-cols-4 gap-3 border-t border-garnet/20 pt-3 md:inset-x-auto md:bottom-[30%] md:left-[7%] md:w-[38%]"
          style={{ opacity: 0 }}
        >
          {featured.specs.map((s) => (
            <div key={s.label}>
              <p className="text-[9px] uppercase tracking-[0.2em] opacity-60">{s.label}</p>
              <p className="mt-1 font-serif text-sm md:text-base">{s.value}</p>
            </div>
          ))}
        </div>

        <div
          ref={buy}
          className="absolute inset-x-5 bottom-[5%] md:inset-x-auto md:bottom-[13%] md:left-[7%] md:w-[38%]"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex rounded-full border border-garnet/25 p-1" role="radiogroup" aria-label="Size">
              {(["50", "100"] as const).map((s) => (
                <button
                  key={s}
                  role="radio"
                  aria-checked={size === s}
                  onClick={() => setSize(s)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${size === s ? "bg-garnet text-ivory" : "hover:bg-garnet/10"}`}
                >
                  {s} ml
                </button>
              ))}
            </div>
            <p className="font-serif text-2xl tabular-nums">€{f.price[size]}</p>
            <button
              onClick={addToBag}
              className="btn-primary"
              aria-live="polite"
            >
              {added ? "Added ✓" : "Add to bag"}
            </button>
          </div>
          <p className="mt-3 max-w-sm text-[11px] leading-relaxed opacity-60">{featured.footnote}</p>
        </div>

        {/* portraits */}
        <div ref={portraits} className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
          {featured.portraits.map((pt, i) => (
            <figure
              key={pt.caption}
              className="pc absolute w-[11vw] min-w-[120px]"
              style={{ opacity: 0, right: i ? "5%" : "4%", top: i ? "14%" : "60%" }}
            >
              <div className="aspect-[4/5] overflow-hidden bg-garnet shadow-[0_20px_50px_-20px_rgba(60,15,20,.45)]">
                <Art tone={pt.tone as "dusk" | "skin"} label={pt.caption} />
              </div>
              <figcaption className="mt-2 font-serif text-xs italic">{pt.caption}</figcaption>
            </figure>
          ))}
        </div>

        <View className="absolute inset-0">
          <FeaturedScene />
        </View>
      </div>
    </section>
  );
}
