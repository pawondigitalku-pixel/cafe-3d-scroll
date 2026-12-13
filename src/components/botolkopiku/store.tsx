"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { hero, variants } from "@/data/content";
import type { ContactSettings } from "@/lib/contact";

type Ctx = {
  index: number;
  select: (i: number) => void;
  step: (d: number) => void;
  contact: ContactSettings;
  /** id varian yang foto botolnya (variant.image) benar-benar ada */
  photos: Record<string, boolean>;
};

const BkContext = createContext<Ctx | null>(null);

/** Varian yang sedang dipilih dipakai bersama oleh hero, varian, racikan, koleksi, dan menu. */
export function BkProvider({
  contact,
  photos,
  children,
}: {
  contact: ContactSettings;
  photos: Record<string, boolean>;
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(() => Math.max(0, variants.findIndex((v) => v.id === hero.startVariant)));
  const select = useCallback((i: number) => setIndex(((i % variants.length) + variants.length) % variants.length), []);
  const step = useCallback((d: number) => setIndex((i) => (i + d + variants.length) % variants.length), []);
  const value = useMemo(() => ({ index, select, step, contact, photos }), [index, select, step, contact, photos]);
  return <BkContext.Provider value={value}>{children}</BkContext.Provider>;
}

export function useBk() {
  const c = useContext(BkContext);
  if (!c) throw new Error("useBk harus di dalam <BkProvider>");
  return { ...c, variant: variants[c.index] };
}
