import BottleSlot from "./BottleSlot";
import { brand, hero } from "@/data/content";
import { instagramProfileUrl, type ContactSettings } from "@/lib/contact";

export default function Hero({ contact }: { contact: ContactSettings }) {
  const igUrl = instagramProfileUrl(contact.instagramBotolkopiku);
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-20 sm:pt-24 lg:min-h-dvh">
      {/* lingkaran lembut di belakang botol */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[52%] size-[min(115vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fffaf2_0%,rgba(255,250,242,0)_68%)] max-lg:top-[46%]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-x-6 px-5 sm:px-8 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4 lg:self-center">
          <h1
            id="hero-title"
            className="max-w-[13ch] text-balance font-display text-[clamp(2.5rem,11.5vw,3rem)] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[3.4rem] xl:text-[3.9rem]"
          >
            {hero.title}
          </h1>
        </div>

        <BottleSlot
          variant={hero.bottleVariant}
          mode="spin"
          ring={hero.ring}
          eager
          className="mx-auto my-2 h-[min(54vh,460px)] w-full max-w-[420px] sm:h-[min(58vh,540px)] lg:col-span-4 lg:my-0 lg:h-[min(68vh,640px)] lg:max-w-none"
        />

        <div className="pb-14 pt-4 lg:col-span-4 lg:pt-0 lg:self-end lg:pb-24 lg:pl-8">
          <p className="max-w-sm text-pretty text-lg leading-relaxed text-cocoa/80 sm:text-xl">{brand.tagline}</p>
          <div className="mt-7 flex flex-col gap-3 whitespace-nowrap sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-cocoa px-6 py-4 text-base font-bold text-cream transition-colors hover:bg-cocoa/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa"
            >
              {hero.primaryCta.label}
            </a>
            {igUrl && (
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-cocoa px-6 py-[14px] text-base font-bold transition-colors hover:bg-cocoa hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa"
              >
                {hero.secondaryCta.label}
              </a>
            )}
          </div>
          <p aria-hidden className="mt-10 hidden items-center gap-3 text-sm font-semibold text-cocoa/55 lg:flex">
            <span className="block h-px w-10 bg-cocoa/30" />
            {hero.scrollHint}
          </p>
        </div>
      </div>
    </section>
  );
}
