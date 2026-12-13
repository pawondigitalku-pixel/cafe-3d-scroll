"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { brand, fragrances, menuLinks } from "@/data/maison";
import { setUI, useUI } from "@/lib/store";
import { BottleGlyph } from "./ui";
import { scrollToTarget } from "./SmoothScroll";

export default function Header() {
  const dark = useUI("headerDark");
  const menuOpen = useUI("menuOpen");
  const bag = useUI("bag");
  const ready = useUI("ready");
  const [lang, setLang] = useState<"EN" | "FR">("EN");
  const ref = useRef<HTMLElement>(null);
  const onDark = dark || menuOpen;

  useEffect(() => {
    if (!ready || !ref.current) return;
    gsap.fromTo(ref.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 });
  }, [ready]);

  return (
    <>
      <header
        ref={ref}
        className={`fixed inset-x-0 top-0 z-[60] grid grid-cols-3 items-center px-4 py-3 transition-colors duration-500 md:px-8 md:py-4 ${
          onDark ? "text-ivory" : "text-garnet"
        }`}
        style={{ opacity: 0 }}
      >
        <div className="flex items-center gap-1 justify-self-start" role="group" aria-label="Language">
          {(["EN", "FR"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={`h-7 w-8 rounded-full text-[10px] font-semibold tracking-[0.12em] transition-colors ${
                lang === l ? (onDark ? "bg-ivory text-garnet" : "bg-garnet text-ivory") : "opacity-60 hover:opacity-100"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            setUI({ menuOpen: false });
            scrollToTarget(0);
          }}
          className="flex flex-col items-center justify-self-center leading-none"
          aria-label={`${brand.name} — back to top`}
        >
          <BottleGlyph className="mb-1 h-4 w-3.5" />
          <span className="font-display text-[15px] tracking-[0.22em]">{brand.name}</span>
          <span className="font-serif text-[10px] italic opacity-75">Parfums</span>
        </button>

        <div className="flex items-center gap-2 justify-self-end">
          <button
            onClick={() => setUI({ menuOpen: !menuOpen })}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className={`h-8 rounded-full border px-4 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${
              onDark ? "border-ivory/40 hover:bg-ivory hover:text-garnet" : "border-garnet/30 hover:bg-garnet hover:text-ivory"
            }`}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <button
            aria-label={`Bag, ${bag} items`}
            className={`relative grid h-8 w-8 place-items-center rounded-full ${onDark ? "bg-brass text-garnet" : "bg-garnet text-ivory"}`}
          >
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M4 7h12l-1 10H5L4 7Zm3 0a3 3 0 0 1 6 0" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {bag > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brass px-1 text-[9px] font-bold text-garnet">
                {bag}
              </span>
            )}
          </button>
        </div>
      </header>
      <Menu open={menuOpen} />
    </>
  );
}

function Menu({ open }: { open: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      gsap.set(el, { clipPath: "inset(0 0 100% 0)", visibility: "hidden" });
      return;
    }
    const links = el.querySelectorAll(".m-link");
    const rows = el.querySelectorAll(".m-row");
    if (open) {
      gsap.set(el, { visibility: "visible" });
      gsap.to(el, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "expo.inOut" });
      gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", delay: 0.35 });
      gsap.fromTo(rows, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.03, ease: "power2.out", delay: 0.5 });
    } else {
      gsap.to(el, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.7,
        ease: "expo.inOut",
        onComplete: () => gsap.set(el, { visibility: "hidden" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setUI({ menuOpen: false });
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (sel: string) => {
    setUI({ menuOpen: false });
    setTimeout(() => scrollToTarget(sel), 350);
  };
  const targets = ["#collection", "#featured", "#atelier", "#lookbook", "#contact"];

  return (
    <div
      id="site-menu"
      ref={ref}
      className="fixed inset-0 z-[55] overflow-y-auto bg-garnet px-6 pb-10 pt-24 text-ivory md:px-12 md:pt-28"
      aria-hidden={!open}
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.3fr_1fr]">
        <nav aria-label="Main">
          <ul>
            {menuLinks.map((l, i) => (
              <li key={l} className="overflow-hidden">
                <button
                  onClick={() => go(targets[i])}
                  tabIndex={open ? 0 : -1}
                  className="m-link group flex items-baseline gap-4 py-1 text-left font-serif text-[clamp(2.4rem,6.4vw,5.4rem)] leading-[1.02] transition-colors hover:text-brass"
                >
                  <span className="font-sans text-[10px] tracking-[0.2em] opacity-50">0{i + 1}</span>
                  <span className="group-hover:italic">{l}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.28em] opacity-60">The collection</p>
          <ul className="divide-y divide-ivory/15 border-y border-ivory/15">
            {fragrances.map((f) => (
              <li key={f.id} className="m-row flex items-center justify-between py-2.5 text-sm">
                <span className="flex items-baseline gap-4">
                  <span className="text-[10px] opacity-50">N° {f.no}</span>
                  <span className="font-serif text-base">{f.name}</span>
                </span>
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] opacity-70">
                  {f.inStock ? "Available" : "Waitlist"}
                  <span className={`h-1.5 w-1.5 rounded-full ${f.inStock ? "bg-brass" : "border border-ivory/60"}`} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
