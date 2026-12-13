"use client";

/**
 * Botol 3D yang "menempel" ke elemen [data-bottle-slot] di halaman.
 * Setiap frame, botol mencari slot yang paling dekat dengan tengah layar lalu
 * menyesuaikan posisi, ukuran, varian (label + warna isi) dan teks cincin.
 *
 * Atribut slot:
 *   data-bottle-slot                 penanda
 *   data-variant="kopi-susu-gula-aren"
 *   data-mode="spin" | "front"       spin: berputar pelan, front: label menghadap depan
 *   data-ring="teks cincin"          opsional
 *   data-ring-color="#4A2C20"        opsional
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { brand, variants } from "@/data/content";
import { drawLabel, drawRing, readFonts, toTexture, type Fonts } from "./textures";

const MODEL_H = 2.32; // tinggi botol (unit 3D), dipakai untuk skala ke ukuran slot
const TAU = Math.PI * 2;

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- bentuk botol ---------- */

const v2 = (x: number, y: number) => new THREE.Vector2(x, y);

function glassProfile() {
  return [
    v2(0, 0), v2(0.4, 0), v2(0.47, 0.015), v2(0.5, 0.07), v2(0.505, 0.16),
    v2(0.505, 1.34), v2(0.495, 1.45), v2(0.46, 1.56), v2(0.4, 1.66), v2(0.32, 1.74),
    v2(0.25, 1.8), v2(0.215, 1.86), v2(0.21, 1.98),
  ];
}

function liquidProfile() {
  return [
    v2(0, 0.03), v2(0.42, 0.03), v2(0.47, 0.08), v2(0.48, 0.16),
    v2(0.48, 1.34), v2(0.47, 1.44), v2(0.44, 1.53), v2(0.4, 1.6), v2(0, 1.6),
  ];
}

/** Tutup putih bergerigi seperti tutup botol asli BotolKopiku. */
function capGeometry() {
  const g = new THREE.CylinderGeometry(0.245, 0.25, 0.34, 120, 1, false);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const r = Math.hypot(v.x, v.z);
    if (r < 0.2) continue; // tutup atas
    const a = Math.atan2(v.z, v.x);
    const k = (r + Math.max(0, Math.cos(a * 60)) * 0.007) / r;
    pos.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(40,22,14,0.45)");
  g.addColorStop(1, "rgba(40,22,14,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/* ---------- adegan ---------- */

type RingTex = { key: string; tex: THREE.CanvasTexture };

function Bottle({ fonts }: { fonts: Fonts }) {
  const { gl, size, viewport, camera } = useThree();
  const root = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  const label = useRef<THREE.MeshStandardMaterial>(null);
  const liquid = useRef<THREE.MeshPhysicalMaterial>(null);
  const ringFront = useRef<THREE.MeshBasicMaterial>(null);
  const ringBack = useRef<THREE.MeshBasicMaterial>(null);

  const aniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
  const geo = useMemo(
    () => ({
      glass: new THREE.LatheGeometry(glassProfile(), 72),
      liquid: new THREE.LatheGeometry(liquidProfile(), 72),
      // thetaStart -π: tengah tekstur (u = 0.5) menghadap kamera
      label: new THREE.CylinderGeometry(0.512, 0.512, 0.98, 96, 1, true, -Math.PI, TAU),
      cap: capGeometry(),
      ring: new THREE.CylinderGeometry(0.9, 0.9, 0.12, 128, 1, true, -Math.PI, TAU),
    }),
    [],
  );
  const labels = useMemo(() => {
    const m = new Map<string, THREE.CanvasTexture>();
    for (const v of variants) m.set(v.id, toTexture(drawLabel(v, fonts), aniso));
    return m;
  }, [fonts, aniso]);
  const shadow = useMemo(() => shadowTexture(), []);

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      labels.forEach((t) => t.dispose());
      shadow.dispose();
    },
    [geo, labels, shadow],
  );

  // keadaan animasi (tanpa re-render React)
  const s = useRef({
    slot: null as HTMLElement | null,
    shown: "",
    pending: "",
    swapAt: Infinity,
    rot: 0,
    rotTarget: 0,
    ringRot: 0,
    lastScroll: 0,
    flying: false,
    ring: null as RingTex | null,
    liquid: new THREE.Color(),
    liquidTarget: new THREE.Color(),
    reduce: reduceMotion(),
  });

  useFrame((state, dt) => {
    const st = s.current;
    const g = root.current;
    if (!g || !spinner.current || !ring.current) return;
    dt = Math.min(dt, 0.05);

    // 1. slot terdekat dengan tengah layar
    const slots = document.querySelectorAll<HTMLElement>("[data-bottle-slot]");
    let best: HTMLElement | null = null;
    let bestRect: DOMRect | null = null;
    let bestD = Infinity;
    for (const el of slots) {
      const r = el.getBoundingClientRect();
      if (!r.height) continue;
      const d = Math.abs(r.top + r.height / 2 - size.height / 2);
      if (d < bestD) {
        bestD = d;
        best = el;
        bestRect = r;
      }
    }
    if (!best || !bestRect) {
      g.visible = false;
      return;
    }

    // 2. ubah piksel → unit dunia
    const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const px = vp.height / size.height;
    const tx = (bestRect.left + bestRect.width / 2 - size.width / 2) * px;
    const ty = -(bestRect.top + bestRect.height / 2 - size.height / 2) * px;
    const ts = (bestRect.height * px) / MODEL_H;
    const half = (MODEL_H * ts) / 2;
    const targetOnScreen = Math.abs(ty) < vp.height / 2 + half;

    if (best !== st.slot) {
      const curOnScreen = st.slot !== null && g.visible && Math.abs(g.position.y) < vp.height / 2 + half;
      st.flying = !st.reduce && curOnScreen && targetOnScreen;
      if (!st.flying) {
        g.position.set(tx, ty, 0);
        g.scale.setScalar(ts);
      }
      st.slot = best;
    }

    const k = 1 - Math.exp(-dt * (st.flying ? 7 : 40));
    g.position.x += (tx - g.position.x) * k;
    g.position.y += (ty - g.position.y) * k;
    g.scale.setScalar(g.scale.x + (ts - g.scale.x) * k);
    if (st.flying && Math.abs(tx - g.position.x) + Math.abs(ty - g.position.y) < 0.01) st.flying = false;
    g.visible = targetOnScreen || st.flying;

    // 3. varian: putar satu kali, ganti label saat label membelakangi kamera
    const want = best.dataset.variant || variants[0].id;
    const mode = best.dataset.mode === "spin" ? "spin" : best.dataset.mode === "still" ? "still" : "front";
    const scrollY = window.scrollY;
    const scrollDelta = scrollY - st.lastScroll;
    st.lastScroll = scrollY;

    const applyVariant = (id: string) => {
      const v = variants.find((x) => x.id === id) ?? variants[0];
      if (label.current) {
        label.current.map = labels.get(v.id)!;
        label.current.needsUpdate = true;
      }
      st.liquidTarget.set(v.liquid);
      st.shown = id;
    };

    if (!st.shown) {
      applyVariant(want);
      st.liquid.copy(st.liquidTarget);
    } else if (want !== st.shown && want !== st.pending) {
      if (st.reduce || !g.visible || mode === "still") {
        applyVariant(want);
        st.pending = "";
      } else {
        st.pending = want;
        const base = Math.round(st.rot / TAU) * TAU;
        st.rotTarget = base + TAU;
        st.swapAt = base + Math.PI;
      }
    }
    if (st.pending && st.rot >= st.swapAt) {
      applyVariant(st.pending);
      st.pending = "";
      st.swapAt = Infinity;
    }

    // 4. rotasi
    if (st.reduce || mode === "still") {
      if (mode === "still" && st.pending) {
        applyVariant(st.pending);
        st.pending = "";
      }
      st.rot = 0;
    } else if (st.pending) {
      st.rot += (st.rotTarget - st.rot) * (1 - Math.exp(-dt * 3.2)) + dt * 0.6;
      st.rot = Math.min(st.rot, st.rotTarget);
    } else if (mode === "spin") {
      st.rot += dt * 0.35 + scrollDelta * 0.0035;
    } else {
      const base = Math.round(st.rot / TAU) * TAU;
      const wobble = Math.sin(state.clock.elapsedTime * 0.7) * 0.22;
      st.rot += (base + wobble - st.rot) * (1 - Math.exp(-dt * 2.5));
    }
    spinner.current.rotation.y = st.rot;

    st.liquid.lerp(st.liquidTarget, 1 - Math.exp(-dt * 4));
    liquid.current?.color.copy(st.liquid);

    // 5. cincin teks
    const ringText = best.dataset.ring;
    if (ringText) {
      const color = best.dataset.ringColor || brand.colors.brown;
      const key = ringText + color;
      if (st.ring?.key !== key) {
        st.ring?.tex.dispose();
        st.ring = { key, tex: toTexture(drawRing(ringText, color, fonts), aniso) };
        st.ring.tex.wrapS = THREE.RepeatWrapping;
        for (const m of [ringFront.current, ringBack.current]) {
          if (!m) continue;
          m.map = st.ring.tex;
          m.needsUpdate = true;
        }
      }
      if (!st.reduce) st.ringRot -= dt * 0.22 + scrollDelta * 0.0025;
      ring.current.rotation.y = st.ringRot;
    }
    ring.current.visible = Boolean(ringText);
  });

  return (
    <group ref={root} visible={false}>
      {/* sedikit miring supaya terlihat dari atas */}
      <group rotation={[0.14, 0, 0.04]} position={[0, -MODEL_H / 2, 0]}>
        <group ref={spinner}>
          <mesh geometry={geo.liquid} renderOrder={1}>
            <meshPhysicalMaterial ref={liquid} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.25} />
          </mesh>
          <mesh geometry={geo.label} position={[0, 0.74, 0]} renderOrder={2}>
            <meshStandardMaterial ref={label} roughness={0.55} metalness={0} />
          </mesh>
          <mesh geometry={geo.glass} renderOrder={3}>
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.22}
              roughness={0.04}
              metalness={0}
              clearcoat={1}
              clearcoatRoughness={0.05}
              depthWrite={false}
            />
          </mesh>
          {/* cincin segel + tutup putih bergerigi (seperti botol asli) */}
          <mesh position={[0, 1.91, 0]}>
            <cylinderGeometry args={[0.236, 0.236, 0.06, 64]} />
            <meshStandardMaterial color="#f4f2ee" roughness={0.5} />
          </mesh>
          <mesh geometry={geo.cap} position={[0, 2.13, 0]}>
            <meshStandardMaterial color="#fbfaf7" roughness={0.42} />
          </mesh>
          <mesh position={[0, 2.302, 0]}>
            <cylinderGeometry args={[0.238, 0.245, 0.012, 64]} />
            <meshStandardMaterial color="#ffffff" roughness={0.3} />
          </mesh>
        </group>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} scale={[1.9, 1.9, 1]}>
          <planeGeometry />
          <meshBasicMaterial map={shadow} transparent depthWrite={false} />
        </mesh>

        <group ref={ring} position={[0, 1.56, 0]} rotation={[0.1, 0, -0.14]}>
          <mesh geometry={geo.ring} renderOrder={0}>
            <meshBasicMaterial ref={ringBack} transparent side={THREE.BackSide} opacity={0.35} depthWrite={false} />
          </mesh>
          <mesh geometry={geo.ring} renderOrder={4}>
            <meshBasicMaterial ref={ringFront} transparent side={THREE.FrontSide} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/** Tandai <html> selama kanvas 3D hidup, supaya gambar cadangan disembunyikan. */
function WebglFlag() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("has-webgl");
    return () => html.classList.remove("has-webgl");
  }, []);
  return null;
}

async function loadFonts(): Promise<Fonts> {
  const f = readFonts();
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load(`700 100px ${f.display}`),
        document.fonts.load(`600 60px ${f.display}`),
        document.fonts.load(`600 30px ${f.sans}`),
        document.fonts.load(`700 30px ${f.sans}`),
      ]),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch {
    /* pakai font cadangan */
  }
  return f;
}

export default function BottleScene() {
  const [fonts, setFonts] = useState<Fonts | null>(null);

  useEffect(() => {
    let alive = true;
    loadFonts().then((f) => alive && setFonts(f));
    return () => {
      alive = false;
    };
  }, []);

  if (!fonts) return null;

  return (
    <Canvas
      aria-hidden
      className="!fixed inset-0 !h-dvh !w-full"
      style={{ pointerEvents: "none", zIndex: 30 }}
      flat
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 26 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <WebglFlag />
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 6]} intensity={1.5} />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#ffe6c7" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 3, 5]} scale={[8, 2.5, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[2, 8, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[5, 0, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[2, 8, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#ffd9a8" position={[0, -3, 3]} scale={3} />
      </Environment>
      <Bottle fonts={fonts} />
    </Canvas>
  );
}
