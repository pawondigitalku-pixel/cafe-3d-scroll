"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, RoundedBox, View } from "@react-three/drei";
import { fragrances } from "@/data/maison";
import { scroll } from "@/lib/store";
import { Bottle } from "./Bottle";
import { Studio } from "./Scene";

gsap.registerPlugin(ScrollTrigger);

const N = fragrances.length;
const STEP = 0.36; // radians between items on the arc
const R = 7.5;
const indexFromProgress = (p: number) => Math.round(p * (N - 1));

/**
 * Concave gallery: the camera stands inside a ring of niches; scroll turns
 * the ring so each extrait passes the front. The current item is lerped every
 * frame (damped), never snapped.
 */
function CollectionScene() {
  const ring = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);
  const offset = useRef(0);
  const panelMat = useMemo(
    () =>
      fragrances.map(
        (_, i) => new THREE.MeshStandardMaterial({ color: new THREE.Color(i % 2 ? "#ead9c6" : "#f2e6d8"), roughness: 0.9 }),
      ),
    [],
  );

  useFrame((state, dt) => {
    const target = scroll.collection * (N - 1);
    offset.current += (target - offset.current) * (1 - Math.exp(-dt * 6));
    const t = state.clock.elapsedTime;
    const cam = state.camera as THREE.PerspectiveCamera;
    cam.position.y = cam.aspect < 0.85 ? 0.1 : 0.35;
    if (ring.current) ring.current.rotation.y = offset.current * STEP;
    items.current.forEach((g, i) => {
      if (!g) return;
      const d = Math.abs(i - offset.current);
      const focus = Math.max(0, 1 - d);
      const sc = 0.95 + focus * 0.3;
      g.scale.setScalar(sc);
      g.rotation.y = t * 0.3 * focus + (1 - focus) * 0.25 + i;
      g.position.y = -1.6 + 1.2 * 0.72 * sc + focus * 0.12 + Math.sin(t + i) * 0.03 * focus;
    });
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.35, 0]} fov={48} />
      <Studio />
      <group ref={ring}>
        {fragrances.map((f, i) => {
          const a = i * STEP;
          return (
            <group key={f.id} rotation={[0, -a, 0]}>
              <group position={[0, 0, -R]}>
                {/* niche panel */}
                <RoundedBox args={[2.1, 4.4, 0.08]} radius={0.04} position={[0, 0.3, -1.1]} material={panelMat[i]} />
                {/* shelf */}
                <RoundedBox args={[1.9, 0.14, 1.3]} radius={0.03} position={[0, -1.67, -0.3]}>
                  <meshStandardMaterial color="#e3d2bd" roughness={0.8} />
                </RoundedBox>
                <group ref={(el) => void (items.current[i] = el)}>
                  <Bottle fragrance={f} scale={0.72} />
                </group>
              </group>
            </group>
          );
        })}
      </group>
    </>
  );
}

export default function Collection() {
  const section = useRef<HTMLElement>(null);
  const ribbon = useRef<SVGTextPathElement>(null);
  const [active, setActive] = useState(0);
  const f = fragrances[active];

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: section.current!,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        scroll.collection = self.progress;
        const a = indexFromProgress(self.progress);
        setActive((p) => (p === a ? p : a));
        ribbon.current?.setAttribute("startOffset", `${-self.progress * 50}%`);
      },
    });
    const head = section.current!.querySelectorAll(".c-head span");
    const tw = gsap.fromTo(
      head,
      { yPercent: 105 },
      {
        yPercent: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: section.current!, start: "top 70%" },
      },
    );
    return () => {
      st.kill();
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);

  const ribbonText = "Ten extraits ✦ Distilled from resin, smoke & skin ✦ Maison d'extraits ✦ Uzès ✦ ";

  return (
    <section ref={section} id="collection" className="relative h-[420vh] bg-[#f1e7da]" aria-label="The collection">
      <div className="sticky top-0 h-[100svh] overflow-hidden text-garnet">
        <h2 className="c-head absolute left-4 top-20 z-[1] flex flex-wrap items-baseline gap-x-4 leading-[0.9] md:left-8 md:top-24">
          <span className="block overflow-hidden">
            <span className="inline-block font-display text-[clamp(3rem,7.5vw,7rem)]">THE TEN</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="inline-block font-serif text-[clamp(3rem,7.5vw,7rem)] italic text-garnet-soft">extraits</span>
          </span>
        </h2>
        <p className="absolute right-4 top-24 hidden text-[10px] font-semibold uppercase tracking-[0.28em] opacity-70 md:right-8 md:top-28 md:block">
          Scroll to turn the gallery
        </p>

        {/* curved ribbon */}
        <svg className="pointer-events-none absolute inset-x-0 bottom-[17%] h-[22vh] w-full" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path id="ribbon" d="M -50,40 Q 500,210 1050,40" fill="none" />
          <text className="font-serif italic" fill="#5e1824" style={{ fontSize: 22 }}>
            <textPath ref={ribbon} href="#ribbon" startOffset="0%">
              {ribbonText.repeat(6)}
            </textPath>
          </text>
        </svg>

        {/* active label */}
        <div className="absolute inset-x-0 bottom-5 z-[1] flex flex-col items-center gap-1 md:bottom-8" aria-live="polite">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] opacity-70">
            N° {f.no} — {f.family}
          </p>
          <p key={f.id} className="hero-name font-serif text-3xl italic md:text-4xl">
            {f.name}
          </p>
          <p className="text-[11px] tracking-[0.12em] opacity-80">
            from €{f.price["50"]} · {f.inStock ? "Available" : "Join the waitlist"}
          </p>
        </div>
        <ul className="sr-only">
          {fragrances.map((x) => (
            <li key={x.id}>
              {x.name}, {x.family}, from €{x.price["50"]}
            </li>
          ))}
        </ul>

        <View className="absolute inset-0">
          <CollectionScene />
        </View>
      </div>
    </section>
  );
}
