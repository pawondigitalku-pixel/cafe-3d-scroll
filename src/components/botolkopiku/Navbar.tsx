"use client";

import { useEffect, useState } from "react";
import { brand, formatRupiah, nav, sizes, variants } from "@/data/content";
import { lenisRef } from "./SmoothScroll";
import MiniBottle from "./MiniBottle";
import { useBk } from "./store";

const mid = sizes.indexOf("250 ml");

/** Navbar tipis + menu layar penuh (daftar bagian dan semua varian). */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { select, photos } = useBk();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    lenisRef.current?.stop();
    return () => {
      document.removeEventListener("keydown", onKey);
      lenisRef.current?.start();
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${open ? "" : "bg-cream/85 backdrop-blur-md"}`}>
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Logo menyusul: ganti teks ini dengan <Image> saat file logo tersedia */}
          <a href="#" className={`font-display text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${open ? "text-cream" : ""}`}>
            {brand.name}
          </a>
          <div className="flex items-center gap-2">
            <a
              href="#pesan"
              className={`hidden rounded-full px-5 py-2 text-sm font-bold transition-colors min-[400px]:inline-block ${open ? "bg-cream text-cocoa" : "bg-cocoa text-cream hover:bg-cocoa/90"}`}
              onClick={() => setOpen(false)}
            >
              {nav.order}
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu-layar"
              onClick={() => setOpen((o) => !o)}
              className={`flex items-center gap-2.5 rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-colors ${open ? "border-cream/60 text-cream" : "border-cocoa/25 bg-cream/70 backdrop-blur hover:border-cocoa"}`}
            >
              <span aria-hidden className="relative block h-2.5 w-4">
                <span className={`absolute left-0 h-0.5 w-4 rounded bg-current transition-transform ${open ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-4 rounded bg-current transition-transform ${open ? "top-1 -rotate-45" : "top-2"}`} />
              </span>
              {open ? nav.close : nav.menu}
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-layar"
        role="dialog"
        aria-modal="true"
        aria-label={nav.menu}
        data-lenis-prevent
        className={`fixed inset-0 z-40 overflow-y-auto bg-cocoa text-cream transition-[clip-path] duration-700 ease-[cubic-bezier(.76,0,.24,1)] ${open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none invisible [clip-path:inset(0_0_100%_0)]"}`}
      >
        <div className="mx-auto grid min-h-full max-w-[1400px] gap-10 px-5 pb-10 pt-24 sm:px-8 lg:grid-cols-12 lg:pt-28">
          <nav aria-label="Navigasi utama" className="lg:col-span-6">
            <ul>
              {nav.links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`group flex items-baseline gap-4 py-1 font-display text-5xl font-semibold leading-tight tracking-tight transition-[transform,color] duration-700 hover:text-white sm:text-7xl ${open ? "translate-y-0" : "translate-y-full"}`}
                    style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                  >
                    <span className="font-sans text-sm font-bold text-cream/40">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-6 lg:pl-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/50">{nav.variantsTitle}</p>
            <ul className="mt-4 divide-y divide-cream/10 border-y border-cream/10">
              {variants.map((v, i) => (
                <li key={v.id}>
                  <a
                    href="#varian"
                    onClick={() => {
                      select(i);
                      setOpen(false);
                    }}
                    className="flex items-center gap-4 py-2.5 transition-colors hover:bg-cream/5"
                  >
                    <MiniBottle v={v} hasPhoto={photos[v.id]} className="h-12 w-6" />
                    <span className="flex-1 font-semibold">{v.name}</span>
                    <span className="text-sm text-cream/60">{formatRupiah(v.prices[mid])}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
