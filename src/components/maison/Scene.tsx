"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, View } from "@react-three/drei";
import * as THREE from "three";

/**
 * One WebGL canvas for the whole page. Sections place <View> elements in the
 * DOM; drei scissors each view's scene into this canvas at that rectangle.
 * Loaded client-only (see Maison.tsx).
 */
export default function Scene() {
  return (
    <Canvas
      className="scene-canvas"
      style={{ position: "fixed", inset: 0, width: "100vw", height: "100lvh", pointerEvents: "none", zIndex: 20 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <ClearEachFrame />
      <View.Port />
    </Canvas>
  );
}

/** Views render with autoClear off; wipe the whole canvas once per frame first. */
function ClearEachFrame() {
  useFrame(({ gl }) => {
    // Rendering an environment map leaves an opaque clear colour behind;
    // reset to transparent so frames with no visible view don't paint black.
    gl.setClearColor(0x000000, 0);
    gl.setScissorTest(false);
    gl.clear(true, true, true);
  }, 0.5);
  return null;
}

/** Warm studio: soft boxes baked into an environment map (no HDR download). */
export function Studio({ warm = true }: { warm?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color={warm ? "#fff0d8" : "#ffffff"} />
      <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#ffcf9a" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff4e2" position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#ffd9a8" position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[5, 4, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffe6c2" position={[0, 1, -5]} scale={3} />
        <Lightformer form="rect" intensity={0.8} color="#8e2a32" position={[0, -3, 2]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
    </>
  );
}
