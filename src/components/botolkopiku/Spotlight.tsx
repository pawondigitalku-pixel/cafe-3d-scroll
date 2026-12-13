"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BottleSlot from "./BottleSlot";
import { brand, formatRupiah, orderMessage, orderNote, sizes, spotlight, variantSection } from "@/data/content";
import { instagramDmUrl, whatsappUrl } from "@/lib/contact";
import { useBk } from "./store";

gsap.registerPlugin(ScrollTrigger);

const textColor = (accent: string) => `color-mix(in srgb, ${accent} 72%, ${brand.colors.brown})`;

/** Pecah nama varian jadi dua baris: baris 1 tebal, baris 2 berwarna aksen. */
function splitName(name: string): [string, string] {
  const w = name.split(" ");
  if (w.length === 1) return [name, ""];
  const cut = w.length >= 3 ? 2 : 1;
  return [w.slice(0, cut).join(" "), w.slice(cut).join(" ")];
}

/**
 * Sorotan varian terpilih. Botol diam di kanan (sticky) sementara judul besar
 * lalu detail produk (spesifikasi, pilih ukuran, tombol pesan) lewat di kiri.
 */
export default function Spotlight() {
  const { variant: v, index, contact } = useBk();
  const [sizeIdx, setSizeIdx] = useState(sizes.indexOf("250 ml"));
  const photosRef = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const [l1, l2] = splitName(v.name);
  const size = sizes[sizeIdx];
  const message = orderMessage(v.name, size);
  const wa = whatsappUrl(contact, message);
  const ig = instagramDmUrl(v.byPartner ? contact.instagramNgurmaa : contact.instagramBotolkopiku);
  const photo = spotlight.photos[v.id] ?? spotlight.photos.default;

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(photosRef.current, {
        yPercent: -40,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  const spec = (label: string, value: string) => (
    <div className="border-t border-cocoa/15 pt-3">
      <dt className="text-xs font-bold uppercase tracking-[0.14em] text-cocoa/55">{label}</dt>
      <dd className="mt-1 font-semibold">{value}</dd>
    </div>
  );

  return (
    <section ref={section} id="varian" aria-labelledby="varian-title" className="relative">
      <div className="mx-auto max-w-[1400px] lg:grid lg:grid-cols-12 lg:px-8">
        {/* panggung botol (sticky) */}
        <div className="sticky top-16 z-10 h-[42vh] bg-cream shadow-[0_18px_18px_-6px_var(--color-cream)] lg:order-2 lg:col-span-6 lg:top-0 lg:h-dvh lg:self-start lg:bg-transparent lg:shadow-none">
          <div className="relative flex h-full items-center justify-center">
            <div
              aria-hidden
              className="absolute size-[min(34vh,80vw)] rounded-full transition-colors duration-700 lg:size-[min(64vh,560px)]"
              style={{ background: `color-mix(in srgb, ${v.accent} 15%, transparent)` }}
            />
            <div ref={photosRef} aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
              <figure className="absolute right-[2%] top-[18%] w-[24%] rotate-[6deg] bg-white p-2 pb-7 shadow-[0_20px_40px_-18px_rgba(74,44,32,0.45)]">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image key={photo} src={photo} alt="" fill sizes="200px" className="object-cover" />
                </div>
              </figure>
              <figure className="absolute bottom-[14%] left-[4%] w-[20%] -rotate-[8deg] bg-white p-2 pb-7 shadow-[0_20px_40px_-18px_rgba(74,44,32,0.45)]">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={spotlight.photos.default} alt="" fill sizes="180px" className="object-cover" />
                </div>
              </figure>
            </div>
            <BottleSlot variant={v.id} mode="front" className="h-[86%] w-[70%] lg:h-[min(70vh,640px)]" />
          </div>
        </div>

        <div className="relative px-5 sm:px-8 lg:order-1 lg:col-span-6 lg:px-0">
          {/* judul besar */}
          <div className="flex min-h-[70vh] flex-col justify-center py-12 lg:min-h-dvh">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/60 sm:text-sm">
              {spotlight.eyebrow} · No. {String(index + 1).padStart(2, "0")}
            </p>
            <h2 id="varian-title" key={v.id} className="bk-rise mt-4 font-display font-semibold leading-[0.9] tracking-tight">
              <span className="block text-[clamp(3rem,13vw,4.5rem)] uppercase lg:text-[clamp(4rem,7.5vw,7.5rem)]">{l1}</span>
              {l2 && (
                <span className="block text-[clamp(2.6rem,11vw,4rem)] lg:text-[clamp(3.4rem,6.5vw,6.5rem)]" style={{ color: textColor(v.accent) }}>
                  {l2}
                </span>
              )}
            </h2>
            {v.tagline && <p className="mt-6 font-display text-2xl font-medium sm:text-3xl">“{v.tagline}”</p>}
          </div>

          {/* detail produk */}
          <div className="flex min-h-[80vh] flex-col justify-center pb-20 lg:min-h-dvh lg:pr-12">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-cocoa/80 sm:text-xl">{v.description}.</p>
            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5">
              {spec(spotlight.specs.category, variantSection.categories[v.category])}
              {spec(spotlight.specs.ingredients, v.ingredients.join(", "))}
              {spec(spotlight.specs.serve, spotlight.serveValue)}
              {spec(spotlight.specs.maker, v.byPartner ? brand.partner : brand.name)}
            </dl>

            <fieldset className="mt-9">
              <legend className="text-xs font-bold uppercase tracking-[0.14em] text-cocoa/55">{spotlight.sizeLabel}</legend>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {sizes.map((s, i) => (
                  <label key={s} className="cursor-pointer">
                    <input type="radio" name="ukuran" className="peer sr-only" checked={i === sizeIdx} onChange={() => setSizeIdx(i)} />
                    <span className="block rounded-full border-2 border-cocoa/20 px-4 py-2 text-sm font-bold transition peer-checked:border-cocoa peer-checked:bg-cocoa peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cocoa">
                      {s}
                      {s === "150 ml" && "*"}
                    </span>
                  </label>
                ))}
                <p className="ml-2 font-display text-3xl font-semibold tabular-nums" aria-live="polite">
                  {formatRupiah(v.prices[sizeIdx])}
                </p>
              </div>
            </fieldset>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-cocoa px-7 py-4 font-bold text-cream transition hover:bg-cocoa/90">
                  {spotlight.ctaWhatsapp} · {size}
                </a>
              )}
              {ig && (
                <a
                  href={ig}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center rounded-full px-7 py-4 font-bold transition ${wa ? "border-2 border-cocoa py-[14px] hover:bg-cocoa hover:text-cream" : "bg-cocoa text-cream hover:bg-cocoa/90"}`}
                >
                  {spotlight.ctaInstagram} @{v.byPartner ? contact.instagramNgurmaa : contact.instagramBotolkopiku}
                </a>
              )}
            </div>
            <p className="mt-4 text-sm text-cocoa/60">* {orderNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
