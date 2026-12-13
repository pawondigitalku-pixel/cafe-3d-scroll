"use client";

import { useEffect, useRef, useState } from "react";
import BottleSlot from "./BottleSlot";
import { brand, formatRupiah, sizes, variants, variantSection } from "@/data/content";

const textColor = (accent: string) => `color-mix(in srgb, ${accent} 70%, ${brand.colors.brown})`;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Cerita varian: botol 3D diam di tempat (sticky) sementara nama-nama varian
 * lewat. Varian yang sedang di tengah layar menentukan label & warna botol.
 */
export default function VariantStory() {
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      // ponsel: teks terbaca di bawah panggung botol, jadi garis pemicunya lebih ke bawah
      { rootMargin: window.matchMedia("(min-width: 1024px)").matches ? "-45% 0px -45% 0px" : "-64% 0px -30% 0px" },
    );
    blocks.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const v = variants[active];
  const mid = sizes.indexOf("250 ml");

  return (
    <section id="varian" aria-labelledby="varian-title" className="relative scroll-mt-4 pt-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/60 sm:text-sm">{variantSection.eyebrow}</p>
        <h2 id="varian-title" className="mt-3 max-w-[16ch] text-balance font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {variantSection.title}
        </h2>
        <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-cocoa/75 sm:text-lg">{variantSection.lede}</p>
      </div>

      <div className="mx-auto mt-6 max-w-7xl lg:mt-0 lg:grid lg:grid-cols-2 lg:px-8">
        {/* panggung botol (sticky) */}
        <div className="sticky top-14 z-10 h-[44vh] bg-cream shadow-[0_18px_18px_-6px_var(--color-cream)] sm:top-16 lg:top-0 lg:h-dvh lg:self-start lg:bg-transparent lg:shadow-none">
          <div className="relative flex h-full items-center justify-center">
            <div
              aria-hidden
              className="absolute size-[min(34vh,78vw)] rounded-full transition-colors duration-700 lg:size-[min(60vh,520px)]"
              style={{ background: `color-mix(in srgb, ${v.accent} 16%, transparent)` }}
            />
            <BottleSlot
              variant={v.id}
              mode="front"
              ring={v.tagline ? `${v.tagline} · ` : `${variantSection.partnerPrefix} ${brand.partner} · ${v.name} · `}
              className="h-[84%] w-[80%] lg:h-[min(72vh,660px)] lg:w-[80%]"
              fallbackAlt=""
            />
            <p aria-hidden className="absolute bottom-3 right-5 font-display text-sm font-semibold text-cocoa/50 lg:bottom-10 lg:right-auto">
              {pad(active + 1)} / {pad(variants.length)}
            </p>
          </div>
        </div>

        {/* daftar varian */}
        <ol className="relative px-5 sm:px-8 lg:px-0 lg:py-[20vh]">
          {variants.map((x, i) => (
            <li
              key={x.id}
              ref={(el) => {
                blocks.current[i] = el;
              }}
              data-index={i}
              className="flex min-h-[62vh] flex-col justify-center py-10 transition-opacity duration-500 lg:min-h-[78vh] lg:pl-10"
              style={{ opacity: i === active ? 1 : 0.35 }}
            >
              <p className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cocoa/60 sm:text-sm">
                <span className="font-display text-base tracking-normal">{pad(i + 1)}</span>
                <span className="h-px w-6 bg-cocoa/30" />
                {variantSection.categories[x.category]}
                {x.byPartner && (
                  <span className="rounded-full bg-cocoa px-2.5 py-1 tracking-[0.08em] text-cream normal-case">
                    {variantSection.partnerPrefix} {brand.partner}
                  </span>
                )}
              </p>
              <h3 className="mt-3 text-balance font-display text-[2.6rem] font-semibold leading-[1] tracking-tight sm:text-6xl xl:text-7xl" style={{ color: textColor(x.accent) }}>
                {x.name}
              </h3>
              {x.tagline && <p className="mt-4 font-display text-xl font-medium sm:text-2xl">“{x.tagline}”</p>}
              <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-cocoa/75 sm:text-lg">{x.description}</p>
              <p className="mt-6 text-sm font-semibold text-cocoa/70">
                {variantSection.priceLabel}{" "}
                <span className="font-display text-2xl font-semibold text-cocoa">{formatRupiah(x.prices[mid])}</span> / {sizes[mid]}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-6 sm:px-8 lg:pl-[calc(50%+2.5rem)]">
        <a href={variantSection.priceLink.href} className="inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-cocoa/40">
          {variantSection.priceLink.label} →
        </a>
      </div>
    </section>
  );
}
