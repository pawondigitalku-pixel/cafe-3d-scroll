"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, View } from "@react-three/drei";
import { atelier, fragrances, lookbook, lookFilters } from "@/data/maison";
import { Bottle } from "./Bottle";
import { Studio } from "./Scene";
import { Art } from "./ui";

gsap.registerPlugin(ScrollTrigger);

/**
 * Sticky section whose inner track slides sideways with vertical scroll.
 * `curve` bends cards round a concave wall based on distance from centre.
 */
function useHorizontalTrack(section: React.RefObject<HTMLElement | null>, curve: boolean, deps: unknown[] = []) {
  useEffect(() => {
    const sec = section.current!;
    const tr = sec.querySelector<HTMLDivElement>("[data-track]")!;
    const apply = (p: number) => {
      const max = Math.max(0, tr.scrollWidth - window.innerWidth);
      tr.style.transform = `translate3d(${-p * max}px,0,0)`;
      if (!curve) return;
      const cx = window.innerWidth / 2;
      tr.querySelectorAll<HTMLElement>(".cv").forEach((c) => {
        // measure the untransformed parent slot, not the bent card itself
        const slot = c.parentElement!.getBoundingClientRect();
        const d = Math.max(-1.4, Math.min(1.4, (slot.left + slot.width / 2 - cx) / cx));
        c.style.transform = `perspective(1100px) rotateY(${-d * 32}deg) translateZ(${Math.abs(d) * 90}px) scale(${1 - Math.abs(d) * 0.06})`;
      });
    };
    const st = ScrollTrigger.create({
      trigger: sec,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    apply(st.progress);
    return () => st.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function Lookbook() {
  const section = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<(typeof lookFilters)[number]>("All");
  const items = lookbook.filter((l) => filter === "All" || l.tag === filter);
  useHorizontalTrack(section, true, [filter]);

  return (
    <section ref={section} id="lookbook" className="relative h-[320vh] bg-ivory" aria-label="Worn and wanted">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden text-garnet">
        <div className="flex flex-col gap-4 px-4 pt-20 md:flex-row md:items-end md:justify-between md:px-8 md:pt-24">
          <h2 className="leading-[0.9]">
            <span className="font-display text-[clamp(2.8rem,7vw,6.4rem)]">WORN </span>
            <span className="font-serif text-[clamp(2.8rem,7vw,6.4rem)] italic text-garnet-soft">&amp; wanted</span>
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter lookbook">
            {lookFilters.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                aria-pressed={filter === t}
                className={`rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition ${
                  filter === t ? "border-garnet bg-garnet text-ivory" : "border-garnet/25 hover:border-garnet"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex flex-1 items-center">
          <div data-track className="flex gap-5 px-[12vw] will-change-transform md:gap-7">
            {items.map((l, i) => (
              <figure key={`${filter}-${l.title}`} className="look-in w-[62vw] shrink-0 sm:w-[38vw] md:w-[22vw]" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="cv origin-center will-change-transform">
                  <div className="aspect-[3/4] overflow-hidden shadow-[0_30px_60px_-30px_rgba(60,15,20,.55)]">
                    <Art tone={l.tone} image={l.image} label={l.title} />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="font-serif text-base italic">{l.title}</span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.22em] opacity-60">{l.tag}</span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>

        <div className="overflow-hidden whitespace-nowrap border-t border-garnet/15 py-3">
          <div className="marquee inline-block font-serif text-lg italic">
            {"Shot in Uzès ✦ Campaign N°1 ✦ Garnet & gold ✦ Worn on skin ✦ ".repeat(8)}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlinthScene() {
  const g = useRef<THREE.Group>(null);
  const f = fragrances[0];
  useFrame((s) => {
    if (g.current) g.current.rotation.y = s.clock.elapsedTime * 0.4;
  });
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.3, 7.5]} fov={30} />
      <Studio />
      <group position={[0, 0.25, 0]}>
        <Bottle ref={g} fragrance={f} scale={0.85} />
      </group>
      <mesh position={[0, -1.6, 0]}>
        <cylinderGeometry args={[1.25, 1.3, 0.9, 64]} />
        <meshStandardMaterial color="#e6dccd" roughness={0.9} />
      </mesh>
    </>
  );
}

const panelBg: Record<string, string> = {
  walnut:
    "repeating-linear-gradient(91deg, rgba(0,0,0,.2) 0 2px, transparent 2px 11px), repeating-linear-gradient(89deg, rgba(255,210,160,.08) 0 1px, transparent 1px 27px), linear-gradient(180deg,#7a4a2c,#3d2215)",
  glow: "radial-gradient(55% 50% at 50% 55%, #f6c063 0%, #c7781f 35%, #5a2a10 75%, #2a120a 100%)",
  plinth: "linear-gradient(180deg,#2a0f14,#4a1620)",
  stone:
    "linear-gradient(90deg, rgba(120,95,60,.25) 1px, transparent 1px) 0 0/33.3% 25%, linear-gradient(0deg, rgba(120,95,60,.25) 1px, transparent 1px) 0 0/33.3% 25%, linear-gradient(160deg,#e5d6b4,#c9b58c)",
  type: "#f3ece2",
};

export function Atelier() {
  const section = useRef<HTMLElement>(null);
  useHorizontalTrack(section, false);

  return (
    <section ref={section} id="atelier" className="relative h-[340vh] bg-[#f6f0e7]" aria-label="The atelier">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden text-garnet">
        <div className="px-4 pb-6 md:px-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] opacity-60">The atelier</p>
          <h2 className="mt-1 font-serif text-[clamp(1.8rem,3.4vw,3rem)] italic leading-none">Made slowly, by hand.</h2>
        </div>
        <div data-track className="flex items-stretch gap-5 px-4 will-change-transform md:gap-6 md:px-8">
          {atelier.map((a, i) => (
            <figure key={a.kind} className={`shrink-0 ${i === 1 || i === 3 ? "w-[78vw] md:w-[40vw]" : "w-[64vw] md:w-[26vw]"}`}>
              <div className="relative h-[58svh] overflow-hidden" style={{ background: panelBg[a.kind] }}>
                {a.kind === "walnut" && (
                  <span className="absolute bottom-4 left-4 rounded-full bg-ivory px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em]">
                    {a.label}
                  </span>
                )}
                {a.kind === "glow" && (
                  <p className="absolute inset-0 grid place-items-center font-serif text-[clamp(2rem,4vw,3.6rem)] italic text-ivory">{a.label}</p>
                )}
                {a.kind === "plinth" && (
                  <>
                    <p className="absolute left-0 right-0 top-6 text-center font-serif text-[clamp(2.4rem,4vw,3.6rem)] italic text-brass/80">Miel</p>
                    <View className="absolute inset-0">
                      <PlinthScene />
                    </View>
                  </>
                )}
                {a.kind === "stone" && (
                  <div className="absolute inset-0 grid place-items-center text-center">
                    <div>
                      <p className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] tracking-[0.2em] text-garnet/80">{a.label}</p>
                      <p className="font-serif text-sm italic text-garnet/70">since 1931</p>
                    </div>
                  </div>
                )}
                {a.kind === "type" && (
                  <div className="absolute inset-0 flex flex-col justify-center px-6">
                    <p className="font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-none">Wear it</p>
                    <p className="font-serif text-[clamp(3rem,7vw,6.4rem)] italic leading-none text-garnet">close.</p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex gap-3 text-[11px] leading-snug opacity-75">
                <span className="font-semibold">{["I", "II", "III", "IV", "V"][i]}</span>
                {a.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
