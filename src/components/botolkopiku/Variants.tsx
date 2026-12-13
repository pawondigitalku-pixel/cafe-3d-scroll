import Image from "next/image";
import Bottle from "./Bottle";
import SectionHeading from "./SectionHeading";
import { brand, formatRupiah, orderNote, partnerVariant, variantSection, variants } from "@/data/content";

const tint = (hex: string, pct: number) => `color-mix(in srgb, ${hex} ${pct}%, white)`;

export default function Variants() {
  return (
    <section id="varian" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading {...variantSection} />

        <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {variants.map((v) => (
            <li
              key={v.id}
              className="flex overflow-hidden rounded-[1.5rem] sm:flex-col sm:rounded-[1.75rem]"
              style={{ background: tint(v.accent, 9) }}
            >
              <div
                className="relative flex w-[36%] shrink-0 items-center justify-center py-5 sm:w-full sm:py-8"
                style={{ background: tint(v.accent, 16) }}
              >
                {v.image ? (
                  <Image src={v.image} alt={`Botol ${v.name}`} width={320} height={420} className="h-32 w-auto object-contain sm:h-48" />
                ) : (
                  <Bottle variant={v} className="h-32 w-auto -rotate-3 drop-shadow-[0_12px_12px_rgba(74,44,32,0.2)] sm:h-48" />
                )}
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-cocoa-soft sm:left-4 sm:top-4 sm:text-[11px]">
                  {v.category === "coffee" ? "Kopi" : "Non-kopi"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="font-display text-xl font-semibold leading-tight" style={{ color: v.accent }}>
                  {v.name}
                </h3>
                {v.tagline && <p className="mt-1 text-sm font-semibold text-cocoa">“{v.tagline}”</p>}
                <p className="mt-1.5 text-[13px] leading-snug text-cocoa-soft sm:text-sm">{v.description}</p>

                <div className="mt-auto pt-4">
                  <p className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-semibold">{formatRupiah(v.prices[1])}</span>
                    <span className="text-xs font-bold text-cocoa-soft">/ {brand.mainSize}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-cocoa-soft">
                    150 ml {formatRupiah(v.prices[0])} · 1 L {formatRupiah(v.prices[2])}
                  </p>
                </div>
              </div>
            </li>
          ))}

          {/* Kartu ke-8: kolaborasi */}
          <li className="flex flex-col justify-between rounded-[1.5rem] bg-cocoa p-5 text-white sm:rounded-[1.75rem] sm:p-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">Kolaborasi</p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">{partnerVariant.name}</h3>
              <p className="mt-1 text-sm font-semibold text-latte">by {partnerVariant.by}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{partnerVariant.description}</p>
            </div>
            <div className="mt-6">
              <p className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-semibold">{formatRupiah(partnerVariant.prices[1])}</span>
                <span className="text-xs font-bold text-white/60">/ {brand.mainSize}</span>
              </p>
              <a href={brand.partner.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-white/75 underline-offset-2 hover:underline">
                {brand.partner.handle}
              </a>
            </div>
          </li>
        </ul>

        <p className="mt-6 text-sm text-cocoa-soft">* {orderNote}</p>
      </div>
    </section>
  );
}
