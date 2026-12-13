import Image from "next/image";
import CopyTemplate from "./CopyTemplate";
import { brand, dmUrl, orderNote, orderSection } from "@/data/content";

export default function Order() {
  const { instagram } = brand;
  return (
    <section id="pesan" aria-labelledby="pesan-title" className="scroll-mt-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-cocoa px-5 py-10 text-cream sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14">
          <Image
            src={orderSection.image.src}
            alt={orderSection.image.alt}
            width={orderSection.image.width}
            height={orderSection.image.height}
            sizes="220px"
            className="pointer-events-none absolute -bottom-14 -right-8 hidden w-40 rotate-[14deg] drop-shadow-[0_20px_24px_rgba(0,0,0,0.35)] lg:block xl:w-44"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/60 sm:text-sm">{orderSection.eyebrow}</p>
              <h2
                id="pesan-title"
                className="mt-3 text-balance font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl"
              >
                {orderSection.title}
              </h2>
              <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-cream/75 sm:text-lg">{orderSection.lede}</p>

              <ol className="mt-8 space-y-3">
                {orderSection.steps.map((step, i) => (
                  <li key={step} className="flex items-center gap-3.5 font-semibold">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream font-display text-base font-semibold text-cocoa">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={dmUrl(instagram.botolkopiku)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-cream px-5 py-4 text-[15px] font-bold sm:px-7 sm:text-base text-cocoa transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  {orderSection.primaryCta.label} @{instagram.botolkopiku}
                </a>
                <a
                  href={dmUrl(instagram.ngurmaa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border-2 border-cream/70 px-5 py-[14px] text-sm font-bold min-[400px]:text-[15px] sm:px-7 sm:text-base text-cream transition-colors hover:border-cream hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  {orderSection.partnerCta.label} @{instagram.ngurmaa}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-10">
              <div className="rounded-[1.5rem] bg-cream p-5 text-cocoa sm:p-6">
                <p className="font-display text-lg font-semibold">{orderSection.template.title}</p>
                <pre className="mt-3 whitespace-pre-wrap rounded-2xl bg-white px-4 py-4 font-sans text-sm leading-relaxed sm:text-[15px]">
                  {orderSection.template.text}
                </pre>
                <div className="mt-4">
                  <CopyTemplate
                    text={orderSection.template.text}
                    copyLabel={orderSection.template.copyLabel}
                    copiedLabel={orderSection.template.copiedLabel}
                  />
                </div>
              </div>
              <p className="mt-4 text-sm text-cream/65 lg:pr-28">* {orderNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
