import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { brand, variantSection, variants, type Variant } from "@/data/content";

/** Foto botol baru dipakai kalau filenya sudah ada di /public. */
const hasImage = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));

/** Aksen digelapkan sedikit supaya nama tetap terbaca di atas putih. */
const textColor = (accent: string) => `color-mix(in srgb, ${accent} 70%, ${brand.colors.brown})`;

const groups = (["coffee", "non-coffee"] as const).map((category) => ({
  category,
  label: variantSection.categories[category],
  items: variants.filter((v) => v.category === category),
}));

export default function Variants() {
  return (
    <section id="varian" aria-labelledby="varian-title" className="scroll-mt-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/60 sm:text-sm">{variantSection.eyebrow}</p>
          <h2
            id="varian-title"
            className="mt-3 text-balance font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl"
          >
            {variantSection.title}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-cocoa/75 sm:text-lg">{variantSection.lede}</p>
        </div>

        {groups.map((g) => (
          <div key={g.category} className="mt-12 sm:mt-16">
            <h3 className="inline-flex items-center gap-2.5 rounded-full bg-cocoa py-2 pl-5 pr-2 font-display text-lg font-semibold text-cream">
              {g.label}
              <span className="grid size-7 place-items-center rounded-full bg-cream/15 text-sm">{g.items.length}</span>
            </h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {g.items.map((v) => (
                <li key={v.id} className="flex">
                  <VariantCard v={v} />
                </li>
              ))}
            </ul>
          </div>
        ))}

        <a
          href={variantSection.priceLink.href}
          className="mt-10 inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-cocoa/40"
        >
          {variantSection.priceLink.label}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

function VariantCard({ v }: { v: Variant }) {
  const maker = v.byPartner ? brand.partner : brand.name;
  return (
    <article className="flex w-full flex-col rounded-[1.75rem] bg-white p-3 shadow-[0_14px_30px_-22px_rgba(74,44,32,0.45)]">
      {hasImage(v.image) && (
        <div className="relative mb-3 aspect-square overflow-hidden rounded-[1.25rem] bg-cream-card">
          <Image src={v.image} alt={`Botol ${v.name}`} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw" className="object-contain" />
        </div>
      )}

      {/* Bagian "label botol" */}
      <div className="rounded-[1.25rem] border-2 border-cream px-4 pb-4 pt-3.5">
        <p className="font-display text-sm font-semibold text-cocoa/55">
          {v.byPartner ? `${variantSection.partnerPrefix} ${maker}` : maker}
        </p>
        <p className="mt-1.5 font-display text-2xl font-semibold leading-[1.1]" style={{ color: textColor(v.accent) }}>
          {v.name}
        </p>
        {v.tagline && <p className="mt-1.5 text-sm font-semibold text-cocoa">{v.tagline}</p>}
        <div aria-hidden="true" className="mt-3 flex h-1.5 w-24 overflow-hidden rounded-full">
          <span className="flex-[3]" style={{ background: v.accent }} />
          <span className="flex-1" style={{ background: v.accent, opacity: 0.45 }} />
          <span className="flex-1" style={{ background: v.accent, opacity: 0.2 }} />
        </div>
      </div>

      <p className="px-2 pb-1 pt-3.5 text-sm leading-relaxed text-cocoa/75">{v.description}</p>
    </article>
  );
}
