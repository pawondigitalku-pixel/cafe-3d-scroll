import Image from "next/image";
import { brand, hero } from "@/data/content";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <div className="lg:col-span-6">
        <h1 className="max-w-[14ch] text-balance font-display text-[clamp(2.4rem,11.5vw,2.75rem)] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:max-w-none lg:text-[3.75rem] xl:text-[4rem]">
          {hero.title}
        </h1>

        <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-cocoa/75 sm:mt-6 sm:text-xl">
          {brand.tagline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={hero.primaryCta.href}
            className="inline-flex items-center justify-center rounded-full bg-cocoa px-7 py-4 text-base font-bold text-cream transition-colors hover:bg-cocoa/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border-2 border-cocoa px-7 py-[14px] text-base font-bold text-cocoa transition-colors hover:bg-cocoa hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa"
          >
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>

      <div className="lg:col-span-6">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          priority
          sizes="(min-width: 1152px) 540px, (min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full rounded-[1.75rem] shadow-[0_24px_48px_-28px_rgba(74,44,32,0.45)] sm:rounded-[2.25rem]"
        />
      </div>
    </section>
  );
}
