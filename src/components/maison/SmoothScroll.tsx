"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, scroll, setUI, uiStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Scroll to an element or y offset, through Lenis when it is running. */
export function scrollToTarget(target: string | number | HTMLElement, opts: { offset?: number; immediate?: boolean } = {}) {
  const l = window.__lenis;
  if (l) l.scrollTo(target as never, { offset: opts.offset ?? 0, immediate: opts.immediate, duration: 1.4 });
  else {
    let y = 0;
    if (typeof target === "number") y = target;
    else {
      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (!el) return;
      y = el.getBoundingClientRect().top + window.scrollY;
    }
    window.scrollTo({ top: y + (opts.offset ?? 0), behavior: opts.immediate ? "auto" : "smooth" });
  }
}

/**
 * Boot: one Lenis instance, stopped until the preloader finishes, driven by
 * GSAP's ticker so ScrollTrigger and smooth scroll share one clock.
 */
export default function SmoothScroll() {
  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const reduced = prefersReducedMotion();

    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
      window.__lenis = lenis;
      lenis.on("scroll", (e: Lenis) => {
        scroll.velocity = e.velocity;
        ScrollTrigger.update();
      });
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
    }

    // Locked until ready (preloader) and while the menu is open.
    document.documentElement.classList.add("is-locked");
    const unsub = uiStore.subscribe(() => {
      const { ready, menuOpen } = uiStore.get();
      const locked = !ready || menuOpen;
      document.documentElement.classList.toggle("is-locked", locked);
      if (lenis) {
        if (locked) lenis.stop();
        else lenis.start();
      }
    });

    const onPointer = (e: PointerEvent) => {
      scroll.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scroll.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Header turns ivory over dark sections.
    const darkTriggers = Array.from(document.querySelectorAll<HTMLElement>("[data-header='dark']")).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 40px",
        end: "bottom 40px",
        onToggle: (self) => setUI({ headerDark: self.isActive }),
      }),
    );

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      unsub();
      darkTriggers.forEach((t) => t.kill());
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}
