"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brand, contactTopics, footer } from "@/data/maison";
import { BottleGlyph, CircleText } from "./ui";
import { scrollToTarget } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [topic, setTopic] = useState(contactTopics[1]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const q = gsap.utils.selector(ref.current);
    const tw = gsap.fromTo(
      q(".ct-line > span"),
      { yPercent: 110 },
      { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 65%" } },
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);

  return (
    <section ref={ref} id="contact" data-header="dark" className="relative bg-garnet px-4 pb-20 pt-28 text-ivory md:px-8 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass">Private consultation — by appointment</p>
        <div className="mt-6 grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <h2 className="font-display text-[clamp(2.6rem,7vw,6.6rem)] leading-[0.95]">
            <span className="ct-line block overflow-hidden">
              <span className="block">LET US COMPOSE</span>
            </span>
            <span className="ct-line block overflow-hidden pb-[0.12em]">
              <span className="flex flex-wrap items-center gap-x-4">
                <em className="font-serif font-normal text-brass">your</em>
                <span className="inline-block h-[0.62em] w-[1.6em] rounded-full bg-brass/90 align-middle" aria-hidden="true" />
                SIGNATURE.
              </span>
            </span>
          </h2>
          <button
            onClick={() => document.getElementById("ct-name")?.focus()}
            className="group relative grid aspect-square w-40 place-items-center justify-self-start rounded-full md:w-48 md:justify-self-end"
            aria-label="Write to us"
          >
            <CircleText
              text="WRITE TO US · PRIVATE CONSULTATION · BESPOKE · "
              size={200}
              fontSize={11}
              className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite] text-ivory/80"
            />
            <span className="grid h-[62%] w-[62%] place-items-center rounded-full bg-brass text-garnet transition-transform duration-500 group-hover:scale-110">
              <span className="font-serif text-sm italic">Write to us</span>
              <span className="-mt-6 text-xl">→</span>
            </span>
          </button>
        </div>

        <div className="mt-14 grid gap-10 border-t border-ivory/15 pt-10 md:grid-cols-2">
          <div>
            <a href={`mailto:${brand.email}`} className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] underline-offset-8 hover:underline">
              {brand.email}
            </a>
            <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.26em] opacity-60">I&rsquo;m writing about</p>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Topic">
              {contactTopics.map((t) => (
                <button
                  key={t}
                  role="radio"
                  aria-checked={topic === t}
                  onClick={() => setTopic(t)}
                  className={`rounded-full border px-4 py-2 text-xs transition ${
                    topic === t ? "border-ivory bg-ivory text-garnet" : "border-ivory/30 hover:border-ivory"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            {sent ? (
              <p className="font-serif text-2xl italic" role="status">
                Merci. The atelier will answer within two days about “{topic}”.
              </p>
            ) : (
              <>
                <label className="field">
                  <span>Name</span>
                  <input id="ct-name" required name="name" autoComplete="name" />
                </label>
                <label className="field">
                  <span>Email</span>
                  <input required type="email" name="email" autoComplete="email" />
                </label>
                <label className="field">
                  <span>Message</span>
                  <textarea name="message" rows={3} placeholder={`About: ${topic}`} />
                </label>
                <button className="btn-brass justify-self-start" type="submit">
                  Send to the atelier →
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const word = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tw = gsap.fromTo(
      word.current!.querySelectorAll(".fw"),
      { yPercent: 100 },
      { yPercent: 0, stagger: 0.05, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: word.current, start: "top 90%" } },
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, []);

  return (
    <footer data-header="dark" className="relative overflow-hidden bg-garnet px-4 pt-10 text-ivory md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-ivory/15 pt-10 sm:grid-cols-2 md:grid-cols-5">
        <div>
          <BottleGlyph className="h-8 w-7 text-brass" />
          <p className="mt-3 text-xs leading-relaxed opacity-70">
            {brand.name} SAS
            <br />
            {brand.tagline}
            <br />
            Composed in Uzès
          </p>
        </div>
        {footer.columns.map((c) => (
          <div key={c.title}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">{c.title}</p>
            <ul className="mt-3 space-y-1 text-sm opacity-80">
              {c.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">Letters from Uzès</p>
          <p className="mt-3 text-sm opacity-80">{footer.newsletter}</p>
          <form className="mt-3 flex border-b border-ivory/40" onSubmit={(e) => e.preventDefault()}>
            <label className="sr-only" htmlFor="nl">
              Your email
            </label>
            <input id="nl" type="email" placeholder="Your email" className="w-full bg-transparent py-2 text-sm placeholder:text-ivory/50 focus:outline-none" />
            <button aria-label="Subscribe" className="px-2">
              →
            </button>
          </form>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">Follow</p>
          <p className="mt-2 flex gap-4 text-sm opacity-80">
            {footer.social.map((s) => (
              <a key={s} href="#" className="hover:text-brass">
                {s}
              </a>
            ))}
          </p>
        </div>
      </div>

      <div ref={word} className="mt-16 select-none" aria-hidden="true">
        <div className="overflow-hidden pt-[3vw] text-center font-display leading-[0.82] text-brass" style={{ fontSize: "min(25vw, 26rem)" }}>
          {brand.name.split("").map((c, i) => (
            <span key={i} className="fw inline-block">
              {c}
            </span>
          ))}
        </div>
        <p className="mt-2 overflow-hidden pb-2 text-center font-serif text-[clamp(1.6rem,4.4vw,4rem)] italic text-brass">
          <span className="fw inline-block">{brand.tagline}</span>
        </p>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-ivory/15 py-6 text-[10px] uppercase tracking-[0.2em] opacity-70 md:flex-row md:justify-between">
        <span>{footer.legal}</span>
        <span className="flex gap-6">
          <a href="#" className="hover:text-brass">
            Privacy &amp; cookies
          </a>
          <button onClick={() => scrollToTarget(0)} className="uppercase tracking-[0.2em] hover:text-brass">
            Back to top ↑
          </button>
        </span>
      </div>
    </footer>
  );
}
