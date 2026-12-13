"use client";
import { forwardRef, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import type { CapStyle, Fragrance } from "@/data/maison";
import { brand } from "@/data/maison";

// ── Shared procedural textures ───────────────────────────────────────────────
let walnutTex: THREE.CanvasTexture | null = null;
function getWalnut() {
  if (walnutTex || typeof document === "undefined") return walnutTex;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#4a2c1b";
  g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 140; i++) {
    const x = Math.random() * 256;
    const w = 0.6 + Math.random() * 2.4;
    g.strokeStyle = `rgba(${20 + Math.random() * 30},${10 + Math.random() * 14},${6},${0.25 + Math.random() * 0.35})`;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, 0);
    for (let y = 0; y <= 512; y += 16) g.lineTo(x + Math.sin(y * 0.02 + i) * 6, y);
    g.stroke();
  }
  const grad = g.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, "rgba(255,200,150,0.08)");
  grad.addColorStop(0.5, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(255,200,150,0.06)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 512);
  walnutTex = new THREE.CanvasTexture(c);
  walnutTex.colorSpace = THREE.SRGBColorSpace;
  walnutTex.anisotropy = 4;
  return walnutTex;
}

const labelCache = new Map<string, THREE.CanvasTexture>();
function makeLabel(f: Fragrance) {
  const key = f.id;
  if (labelCache.has(key)) return labelCache.get(key)!;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 400;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f5eee2";
  g.fillRect(0, 0, 512, 400);
  g.strokeStyle = "#5e1824";
  g.lineWidth = 3;
  g.strokeRect(18, 18, 476, 364);
  g.lineWidth = 1;
  g.strokeRect(28, 28, 456, 344);
  g.fillStyle = "#5e1824";
  g.textAlign = "center";
  g.font = "600 34px Anton, Impact, sans-serif";
  g.fillText(brand.name.split("").join(" "), 256, 98);
  g.font = "italic 64px 'Bodoni Moda', 'Didot', Georgia, serif";
  g.fillText(f.name, 256, 218);
  g.font = "500 22px Manrope, Helvetica, sans-serif";
  g.fillStyle = "#7a5a4a";
  g.fillText(`EXTRAIT DE PARFUM — N° ${f.no}`, 256, 292);
  g.fillText("UZÈS · FRANCE", 256, 330);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  labelCache.set(key, t);
  return t;
}

function useLabel(f: Fragrance) {
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);
  useEffect(() => {
    let alive = true;
    const build = () => alive && setTex(makeLabel(f));
    if (document.fonts?.ready) document.fonts.ready.then(build);
    else build();
    return () => {
      alive = false;
    };
  }, [f]);
  return tex;
}

// ── Shape table ──────────────────────────────────────────────────────────────
// body: [w,h,d,radius]; liquid fills ~80%; label: [w,h]
const SHAPES = {
  pebble: { body: [1.8, 1.6, 1.25, 0.58], label: [0.78, 0.6] },
  square: { body: [1.3, 1.55, 0.85, 0.12], label: [0.82, 0.64] },
  jar: { body: [1.75, 1.15, 1.35, 0.26], label: [0.95, 0.5] },
  tall: { body: [0.95, 2.0, 0.62, 0.1], label: [0.64, 0.82] },
} as const;

function Cap({ style, mats }: { style: CapStyle; mats: ReturnType<typeof useMaterials> }) {
  switch (style) {
    case "brassBall":
      return (
        <mesh material={mats.brass} position={[0, 0.42, 0]} castShadow>
          <sphereGeometry args={[0.44, 48, 48]} />
        </mesh>
      );
    case "brassDome":
      return (
        <group>
          <mesh material={mats.brass} position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.72, 0.72, 0.2, 64]} />
          </mesh>
          <mesh material={mats.brass} position={[0, 0.2, 0]} scale={[1, 0.62, 1]}>
            <sphereGeometry args={[0.72, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
          <mesh material={mats.brass} position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.09, 24, 24]} />
          </mesh>
        </group>
      );
    case "walnut":
      return (
        <RoundedBox args={[0.8, 0.78, 0.8]} radius={0.06} smoothness={4} position={[0, 0.39, 0]} material={mats.walnut} />
      );
    case "ivory":
      return (
        <mesh material={mats.ivory} position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.68, 48]} />
        </mesh>
      );
    case "ebony":
      return (
        <RoundedBox args={[0.62, 0.72, 0.62]} radius={0.05} smoothness={4} position={[0, 0.36, 0]} material={mats.ebony} />
      );
    case "brassTall":
      return (
        <mesh material={mats.brass} position={[0, 0.36, 0]}>
          <cylinderGeometry args={[0.26, 0.3, 0.72, 48]} />
        </mesh>
      );
  }
}

function useMaterials(f: Fragrance) {
  return useMemo(() => {
    const glass = new THREE.MeshPhysicalMaterial({
      color: f.glass,
      transparent: true,
      opacity: 0.17,
      roughness: 0.03,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.4,
      ior: 1.5,
      specularIntensity: 1,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const liquidCol = new THREE.Color(f.liquid);
    const liquid = new THREE.MeshPhysicalMaterial({
      color: liquidCol,
      roughness: 0.18,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.94,
      emissive: liquidCol,
      emissiveIntensity: 0.06,
      envMapIntensity: 0.4,
      sheen: 0.4,
      sheenColor: new THREE.Color("#fff1d6"),
    });
    const brass = new THREE.MeshStandardMaterial({ color: "#d2a955", metalness: 1, roughness: 0.2, envMapIntensity: 1.8 });
    const walnut = new THREE.MeshStandardMaterial({ map: getWalnut(), color: "#ffffff", roughness: 0.55, envMapIntensity: 0.8 });
    const ivory = new THREE.MeshPhysicalMaterial({ color: "#efe5d3", roughness: 0.32, clearcoat: 0.6 });
    const ebony = new THREE.MeshPhysicalMaterial({ color: "#1b1311", roughness: 0.28, clearcoat: 0.8 });
    const collar = brass;
    return { glass, liquid, brass, walnut, ivory, ebony, collar };
  }, [f]);
}

type Props = ThreeElements["group"] & { fragrance: Fragrance };

/**
 * A perfume bottle built from primitives: glass shell, juice, brass collar,
 * cap and a paper label. Centred on the origin, roughly 2.4 units tall.
 */
export const Bottle = forwardRef<THREE.Group, Props>(function Bottle({ fragrance: f, ...rest }, ref) {
  const mats = useMaterials(f);
  const label = useLabel(f);
  const s = SHAPES[f.shape];
  const [w, h, d, r] = s.body;
  const capH = f.cap === "brassBall" ? 0.86 : f.cap === "brassDome" ? 0.8 : 0.75;
  const collarH = 0.14;
  const total = h + collarH + capH;
  const yOffset = -total / 2 + h / 2; // body centre after centring whole bottle
  const fill = 0.8;

  return (
    <group ref={ref} {...rest}>
      <group position={[0, yOffset, 0]}>
        {/* Juice */}
        <RoundedBox
          args={[w - 0.16, (h - 0.16) * fill, d - 0.16]}
          radius={Math.max(0.03, r - 0.08)}
          smoothness={5}
          position={[0, -((h - 0.16) * (1 - fill)) / 2, 0]}
          material={mats.liquid}
          renderOrder={1}
        />
        {/* Glass shell */}
        <RoundedBox args={[w, h, d]} radius={r} smoothness={6} material={mats.glass} renderOrder={2} />
        {/* Thick glass base */}
        <RoundedBox
          args={[w - r * 1.4 - 0.08, 0.1, d - r * 1.4 - 0.08]}
          radius={0.03}
          smoothness={3}
          position={[0, -h / 2 + 0.08, 0]}
          renderOrder={2}
        >
          <meshPhysicalMaterial color={f.glass} transparent opacity={0.35} roughness={0.05} clearcoat={1} depthWrite={false} />
        </RoundedBox>
        {/* Label */}
        {label && (
          <mesh position={[0, f.shape === "jar" ? -0.06 : -0.04, d / 2 + 0.004]} renderOrder={3}>
            <planeGeometry args={[s.label[0], s.label[1]]} />
            <meshStandardMaterial map={label} roughness={0.7} />
          </mesh>
        )}
        {/* Collar + cap */}
        <group position={[0, h / 2, 0]}>
          <mesh material={mats.collar} position={[0, collarH / 2, 0]}>
            <cylinderGeometry args={[0.24, 0.26, collarH, 40]} />
          </mesh>
          <group position={[0, collarH, 0]}>
            <Cap style={f.cap} mats={mats} />
          </group>
        </group>
      </group>
    </group>
  );
});
