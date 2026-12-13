import Image from "next/image";
import { benefits, brand, hero, variants } from "@/data/content";

export default function Hero() {
  return (
    <section className="overflow-hidden pb-12 pt-8 sm:pb-20 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="text-center lg:col-span-5 lg:text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-latte-soft py-1.5 pl-2 pr-4 text-xs font-bold text-cocoa-soft sm:text-sm">
            <span aria-hidden="true" className="flex -space-x-1">
              {variants.map((v) => (
                <span key={v.id} className="size-3 rounded-full ring-2 ring-latte-soft" style={{ background: v.accent }} />
              ))}
            </span>
            {hero.eyebrow}
          </p>

          <h1 className="mx-auto mt-5 max-w-[14ch] text-balance font-display text-[2.75rem] font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:mx-0 lg:text-[4.25rem]">
            {hero.title}
          </h1>

          <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-cocoa-soft sm:text-lg lg:mx-0">
            {hero.lede}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-cocoa px-7 py-4 text-base font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-latte-soft px-7 py-4 text-base font-bold text-cocoa transition-colors hover:bg-latte"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full rounded-[1.75rem] sm:rounded-[2.25rem]"
          />
          <span className="absolute left-1 top-2 -rotate-12 rounded-full bg-[#E3A12A] px-3.5 py-1.5 font-display text-sm font-semibold text-cocoa shadow-sm sm:left-4 sm:top-6 sm:px-4 sm:py-2 sm:text-lg">
            {brand.mainSize}
          </span>
          <span className="absolute bottom-3 right-1 rotate-6 rounded-full bg-[#5E8A2E] px-3.5 py-1.5 font-display text-sm font-semibold text-white shadow-sm sm:bottom-8 sm:right-4 sm:px-4 sm:py-2 sm:text-lg">
            7 rasa
          </span>
        </div>
      </div>

      <ul className="no-scrollbar mx-auto mt-8 flex max-w-6xl gap-2 overflow-x-auto px-5 sm:mt-12 sm:flex-wrap sm:justify-center sm:px-8 lg:justify-start">
        {benefits.map((b) => (
          <li key={b} className="shrink-0 rounded-full border-2 border-latte px-4 py-2 text-sm font-semibold text-cocoa">
            ✓ {b}
          </li>
        ))}
      </ul>
    </section>
  );
}
