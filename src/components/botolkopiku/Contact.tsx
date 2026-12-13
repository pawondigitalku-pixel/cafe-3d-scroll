import BottleSlot from "./BottleSlot";
import CopyTemplate from "./CopyTemplate";
import { brand, footer, orderNote, orderSection } from "@/data/content";
import { instagramDmUrl, instagramProfileUrl, whatsappUrl, type ContactSettings } from "@/lib/contact";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[15px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream sm:px-7 sm:text-base";

function WhatsappIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

/** Penutup: ajakan pesan (kontak dari /pengaturan) + footer. */
export default function Contact({ contact }: { contact: ContactSettings }) {
  const wa = whatsappUrl(contact);
  const ig = instagramDmUrl(contact.instagramBotolkopiku);
  const partner = instagramDmUrl(contact.instagramNgurmaa);
  const hasAny = Boolean(wa || ig || partner);

  return (
    <section id="pesan" aria-labelledby="pesan-title" className="relative scroll-mt-0 overflow-hidden rounded-t-[2.5rem] bg-cocoa text-cream sm:rounded-t-[3.5rem]">
      <div className="mx-auto grid max-w-7xl gap-x-10 px-5 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/60 sm:text-sm">{orderSection.eyebrow}</p>
          <h2 id="pesan-title" className="mt-3 max-w-[12ch] text-balance font-display text-[2.6rem] font-semibold leading-[1] tracking-tight sm:text-6xl lg:text-7xl">
            {orderSection.title}
          </h2>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-cream/75 sm:text-lg">{orderSection.lede}</p>

          <BottleSlot
            variant={orderSection.bottleVariant}
            mode="front"
            ring={orderSection.ring}
            ringColor={brand.colors.cream}
            className="mx-auto my-6 h-[46vh] max-h-[420px] w-full max-w-[360px] lg:hidden"
          />

          <ol className="mt-8 space-y-3">
            {orderSection.steps.map((step, i) => (
              <li key={step} className="flex items-center gap-3.5 font-semibold">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream font-display text-base font-semibold text-cocoa">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>

          {hasAny ? (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btn} bg-cream text-cocoa hover:bg-white`}>
                  <WhatsappIcon />
                  {orderSection.whatsappCta.label}
                </a>
              )}
              {ig && (
                <a
                  href={ig}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btn} ${wa ? "border-2 border-cream/70 py-[14px] hover:border-cream hover:bg-cream/10" : "bg-cream text-cocoa hover:bg-white"}`}
                >
                  {orderSection.primaryCta.label} @{contact.instagramBotolkopiku}
                </a>
              )}
              {partner && (
                <a href={partner} target="_blank" rel="noopener noreferrer" className={`${btn} border-2 border-cream/70 py-[14px] text-sm hover:border-cream hover:bg-cream/10 min-[400px]:text-[15px]`}>
                  {orderSection.partnerCta.label} @{contact.instagramNgurmaa}
                </a>
              )}
            </div>
          ) : (
            <p className="mt-9 font-semibold text-cream/80">{orderSection.noContact}</p>
          )}

          <div className="mt-10 max-w-lg rounded-[1.5rem] bg-cream p-5 text-cocoa sm:p-6">
            <p className="font-display text-lg font-semibold">{orderSection.template.title}</p>
            <pre className="mt-3 whitespace-pre-wrap rounded-2xl bg-white px-4 py-4 font-sans text-sm leading-relaxed sm:text-[15px]">{orderSection.template.text}</pre>
            <div className="mt-4">
              <CopyTemplate text={orderSection.template.text} copyLabel={orderSection.template.copyLabel} copiedLabel={orderSection.template.copiedLabel} />
            </div>
          </div>
          <p className="mt-4 text-sm text-cream/65">* {orderNote}</p>
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-16 flex h-[calc(100dvh-4rem)] items-center">
            <BottleSlot
              variant={orderSection.bottleVariant}
              mode="front"
              ring={orderSection.ring}
              ringColor={brand.colors.cream}
              className="h-[min(70vh,620px)] w-full"
            />
          </div>
        </div>
      </div>

      <footer className="mt-16 sm:mt-24">
        <p aria-hidden className="select-none whitespace-nowrap text-center pb-[4.5vw] font-display text-[18.5vw] font-semibold leading-[0.8] tracking-tight text-cream">
          {footer.wordmark}
        </p>
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-cream/15 px-5 py-6 text-sm text-cream/65 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            {footer.copyright} · {footer.partnerLine}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-cream">
            {[contact.instagramBotolkopiku, contact.instagramNgurmaa].filter(Boolean).map((h) => (
              <li key={h}>
                <a href={instagramProfileUrl(h)!} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  @{h}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </section>
  );
}
