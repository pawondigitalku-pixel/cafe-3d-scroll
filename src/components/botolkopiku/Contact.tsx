import CopyTemplate from "./CopyTemplate";
import { brand, footer, nav, orderNote, orderSection } from "@/data/content";
import { instagramDmUrl, instagramProfileUrl, whatsappUrl, type ContactSettings } from "@/lib/contact";

/** Penutup: ajakan pesan (kontak dari /pengaturan) + footer dengan wordmark besar. */
export default function Contact({ contact }: { contact: ContactSettings }) {
  const wa = whatsappUrl(contact);
  const ig = instagramDmUrl(contact.instagramBotolkopiku);
  const partner = instagramDmUrl(contact.instagramNgurmaa);
  const main = wa ?? ig;
  const waDisplay = contact.whatsappNumber ? "+" + contact.whatsappNumber.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, "$1 $2 $3 $4") : null;

  return (
    <section id="pesan" aria-labelledby="pesan-title" className="relative overflow-hidden bg-cocoa text-cream">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/55 sm:text-sm">{orderSection.eyebrow}</p>
            <h2 id="pesan-title" className="mt-3 font-display font-semibold leading-[0.92] tracking-tight">
              <span className="block text-[clamp(2.8rem,12vw,4.5rem)] uppercase lg:text-[6.5rem]">{orderSection.title[0]}</span>
              <span className="block text-[clamp(2.6rem,11vw,4rem)] text-[#E9B47A] lg:text-[6rem]">{orderSection.title[1]}</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty text-cream/75 sm:text-lg">{orderSection.lede}</p>
          </div>

          {main && (
            <a
              href={main}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={wa ? orderSection.labels.whatsapp : orderSection.labels.instagram}
              className="group relative grid size-40 shrink-0 place-items-center self-start rounded-full bg-[#E9B47A] text-cocoa transition-transform hover:scale-105 sm:size-48 lg:mt-6"
            >
              <svg aria-hidden viewBox="-100 -100 200 200" className="bk-spin absolute inset-0 size-full">
                <defs>
                  <path id="circle-cta" d="M0,-78 A78,78 0 1,1 -0.1,-78" />
                </defs>
                <text fontSize="15" fontWeight={700} letterSpacing="3.5" fill={brand.colors.brown} className="font-display uppercase">
                  <textPath href="#circle-cta">{orderSection.circle.repeat(2)}</textPath>
                </text>
              </svg>
              <span aria-hidden className="grid size-14 place-items-center rounded-full bg-cocoa text-2xl text-cream transition-transform group-hover:rotate-[-45deg]">
                →
              </span>
            </a>
          )}
        </div>

        <div className="mt-14 grid gap-10 border-t border-cream/15 pt-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            {waDisplay && wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="block">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-cream/55">{orderSection.labels.whatsapp}</span>
                <span className="mt-1 block font-display text-2xl font-semibold hover:underline sm:text-3xl">{waDisplay}</span>
              </a>
            )}
            {ig && (
              <a href={ig} target="_blank" rel="noopener noreferrer" className="block">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-cream/55">{orderSection.labels.instagram}</span>
                <span className="mt-1 block font-display text-2xl font-semibold hover:underline sm:text-3xl">@{contact.instagramBotolkopiku}</span>
              </a>
            )}
            {partner && (
              <a href={partner} target="_blank" rel="noopener noreferrer" className="block">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-cream/55">{orderSection.labels.partner}</span>
                <span className="mt-1 block font-display text-xl font-semibold hover:underline">@{contact.instagramNgurmaa}</span>
              </a>
            )}
            {!main && !partner && <p className="font-semibold text-cream/80">{orderSection.noContact}</p>}
          </div>

          <div className="lg:col-span-3">
            {wa && (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cream/55">{orderSection.topicsTitle}</p>
                <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                  {orderSection.topics.map((t) => (
                    <li key={t.label}>
                      <a
                        href={whatsappUrl(contact, t.message)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full border-2 border-cream/30 px-4 py-2 text-sm font-bold transition hover:border-cream hover:bg-cream hover:text-cocoa"
                      >
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[1.5rem] bg-cream p-5 text-cocoa sm:p-6">
              <p className="font-display text-lg font-semibold">{orderSection.template.title}</p>
              <pre className="mt-3 whitespace-pre-wrap rounded-2xl bg-white px-4 py-4 font-sans text-sm leading-relaxed">{orderSection.template.text}</pre>
              <div className="mt-4">
                <CopyTemplate text={orderSection.template.text} copyLabel={orderSection.template.copyLabel} copiedLabel={orderSection.template.copiedLabel} />
              </div>
            </div>
            <p className="mt-3 text-sm text-cream/60">* {orderNote}</p>
          </div>
        </div>
      </div>

      <footer className="mt-20">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cream/55">{footer.columns.menu}</p>
            <ul className="mt-3 space-y-1.5 font-semibold">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cream/55">{footer.columns.contact}</p>
            <ul className="mt-3 space-y-1.5 font-semibold">
              {[contact.instagramBotolkopiku, contact.instagramNgurmaa].filter(Boolean).map((h) => (
                <li key={h}>
                  <a href={instagramProfileUrl(h)!} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    @{h}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p aria-hidden className="mt-10 select-none whitespace-nowrap pb-[4.5vw] text-center font-display text-[18.5vw] font-semibold leading-[0.8] tracking-tight text-[#E9B47A]">
          {footer.wordmark}
        </p>
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 border-t border-cream/15 px-5 py-6 text-sm text-cream/60 sm:flex-row sm:justify-between sm:px-8">
          <p>{footer.copyright}</p>
          <p>{footer.partnerLine}</p>
        </div>
      </footer>
    </section>
  );
}
