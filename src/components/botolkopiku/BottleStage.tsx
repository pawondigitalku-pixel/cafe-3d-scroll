"use client";

import dynamic from "next/dynamic";

// three.js hanya jalan di browser
const BottleScene = dynamic(() => import("./three/BottleScene"), { ssr: false });

export default function BottleStage() {
  return <BottleScene />;
}
