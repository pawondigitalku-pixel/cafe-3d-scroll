"use client";
import { useSyncExternalStore } from "react";

/**
 * Scroll progress per section (0..1), written by ScrollTrigger, read every
 * frame by the 3D scenes. Plain mutable object: no React re-render per frame.
 */
export const scroll = {
  hero: 0,
  featured: 0,
  collection: 0,
  scent: 0,
  composition: 0,
  pointerX: 0,
  pointerY: 0,
  velocity: 0,
};

/** Tiny observable store for UI state that React must render. */
function createStore<T>(initial: T) {
  let state = initial;
  const subs = new Set<() => void>();
  return {
    get: () => state,
    set: (next: T | ((s: T) => T)) => {
      state = typeof next === "function" ? (next as (s: T) => T)(state) : next;
      subs.forEach((fn) => fn());
    },
    subscribe: (fn: () => void) => {
      subs.add(fn);
      return () => subs.delete(fn);
    },
  };
}

export const uiStore = createStore({
  ready: false,
  menuOpen: false,
  bag: 0,
  headerDark: false,
});

export function useUI<K extends keyof ReturnType<typeof uiStore.get>>(key: K) {
  return useSyncExternalStore(
    uiStore.subscribe,
    () => uiStore.get()[key],
    () => uiStore.get()[key],
  );
}

export const setUI = (patch: Partial<ReturnType<typeof uiStore.get>>) =>
  uiStore.set((s) => ({ ...s, ...patch }));

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Map v from [a,b] to [0,1], clamped. */
export const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
