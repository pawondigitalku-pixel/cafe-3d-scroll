import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { brand, order, orderNote, whatsappLink } from "@/data/content";

export default function Order() {
  const wa = whatsappLink();
  const { whatsapp, instagram } = order.channels;
  return (
    <section id="pesan" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-latte-soft px-5 py-12 sm:rounded-[2.5rem] sm:px-12 sm:py-16">
          <Image
            src={order.decorImage.src}
            alt={order.decorImage.alt}
            width={order.decorImage.width}
            height={order.decorImage.height}
            sizes="200px"
            className="pointer-events-none absolute -right-6 -top-6 hidden w-36 rotate-12 lg:block xl:w-44"
          />
          <SectionHeading eyebrow={order.eyebrow} title={order.title} align="center" />

          <ol className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 sm:flex-row sm:justify-center sm:gap-3">
            {order.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-full bg-white px-4 py-2.5 text-sm font-semibold">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-cocoa text-xs font-bold text-white">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
            <div className="flex flex-col rounded-[1.5rem] bg-cocoa p-6 text-white sm:p-8">
              <InstagramIcon className="size-8" />
              <h3 className="mt-4 font-display text-2xl font-semibold">{instagram.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/75">{instagram.body}</p>
              <a
                href={brand.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-3.5 text-sm font-bold text-cocoa transition-transform hover:-translate-y-0.5"
              >
                {instagram.cta} {brand.instagram.handle}
              </a>
            </div>

            <div className="flex flex-col rounded-[1.5rem] bg-white p-6 sm:p-8">
              <WhatsAppIcon className="size-8" />
              <h3 className="mt-4 font-display text-2xl font-semibold">{whatsapp.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa-soft">{whatsapp.body}</p>
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-latte px-5 py-3.5 text-sm font-bold text-cocoa transition-transform hover:-translate-y-0.5"
                >
                  {whatsapp.cta}
                </a>
              ) : (
                <span className="mt-6 inline-flex items-center justify-center rounded-full border-2 border-latte px-5 py-3 text-center text-sm font-semibold text-cocoa-soft">
                  {whatsapp.fallback}
                </span>
              )}
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-cocoa-soft">* {orderNote}</p>
        </div>
      </div>
    </section>
  );
}
