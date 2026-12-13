import { brand, hero } from "@/data/content";

export default function Hero() {
  const [lineOne, lineTwo] = hero.titleLines;

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-5 sm:px-8 lg:px-14"
    >
      {/* Masthead */}
      <header className="pt-5 sm:pt-7">
        <div className="flex items-baseline justify-between gap-4">
          <a href="#" className="display text-[1.375rem] leading-none tracking-[-0.01em] sm:text-2xl">
            {brand.name}
          </a>
          <p className="text-right text-[10px] font-medium uppercase leading-tight tracking-[0.2em] text-ink-soft sm:text-[11px]">
            {hero.edition}
            <span aria-hidden="true" className="mx-2 hidden sm:inline">·</span>
            <br className="sm:hidden" />
            {hero.established}
          </p>
        </div>
        {/* Garis ganda ala sampul */}
        <div className="mt-4 h-px bg-ink sm:mt-5" />
        <div className="mt-[3px] h-px bg-ink/30" />
      </header>

      {/* Isi sampul */}
      <div className="grid flex-1 grid-cols-1 gap-y-12 py-10 sm:py-14 lg:grid-cols-12 lg:gap-x-12 lg:py-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft sm:text-xs">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-olive" />
            {hero.kicker[0]}
            <span className="hidden sm:inline">
              <span aria-hidden="true" className="mx-1">·</span> {hero.kicker[1]}
            </span>
          </p>

          <h1
            id="hero-title"
            className="display mt-6 text-[clamp(2.75rem,19vw,6.5rem)] font-[380] leading-[0.92] tracking-[-0.025em] sm:mt-8 lg:text-[clamp(5.5rem,9.4vw,10rem)]"
          >
            <span className="block">{lineOne}</span>
            <span className="display-italic block whitespace-nowrap text-terracotta">{lineTwo}</span>
          </h1>

          <div aria-hidden="true" className="mt-8 h-px w-16 bg-ink/60 sm:mt-10" />

          <p className="mt-6 max-w-[34ch] text-pretty text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
            {hero.lede}
          </p>

          <div className="mt-9 sm:mt-10">
            <a
              href={hero.cta.href}
              className="group inline-flex items-center gap-3 rounded-md bg-ink px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
            >
              {hero.cta.label}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>
        </div>

        <figure className="flex flex-col justify-center lg:col-span-5 lg:border-l lg:border-ink/20 lg:pl-12">
          <div className="mx-auto w-full max-w-[440px] lg:mr-0 lg:max-w-[min(100%,calc((100svh-15rem)*0.8))]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-paper-deep ring-1 ring-ink/15">
            {hero.image.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={hero.image.src} alt={hero.image.alt} className="size-full object-cover" />
            ) : (
              <BottlePlaceholder label={hero.image.alt} />
            )}
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4">
            <span className="display-italic font-serif text-sm text-ink-soft">{hero.image.caption}</span>
            <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-ink-soft/70">Hal. 01</span>
          </figcaption>
          </div>
        </figure>
      </div>

      {/* Catatan kaki sampul */}
      <footer className="border-t border-ink/25 pb-6 sm:pb-8">
        <dl className="grid grid-cols-3 divide-x divide-ink/15">
          {hero.notes.map((note) => (
            <div key={note.label} className="px-3 pt-4 first:pl-0 last:pr-0 sm:px-6 sm:pt-5">
              <dt className="text-[10px] uppercase tracking-[0.2em] text-ink-soft sm:text-[11px]">{note.label}</dt>
              <dd className="display mt-1 text-lg leading-tight sm:text-2xl">{note.value}</dd>
            </div>
          ))}
        </dl>
      </footer>
    </section>
  );
}

function BottlePlaceholder({ label }: { label: string }) {
  return (
    <div role="img" aria-label={`Placeholder foto: ${label}`} className="absolute inset-0">
      {/* Bingkai dalam + tanda potong */}
      <div className="absolute inset-3 border border-ink/10 sm:inset-4" />
      {[
        "left-3 top-3 border-l border-t sm:left-4 sm:top-4",
        "right-3 top-3 border-r border-t sm:right-4 sm:top-4",
        "bottom-3 left-3 border-b border-l sm:bottom-4 sm:left-4",
        "bottom-3 right-3 border-b border-r sm:bottom-4 sm:right-4",
      ].map((pos) => (
        <span key={pos} className={`absolute size-4 border-ink/50 ${pos}`} />
      ))}

      <span className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.2em] text-ink-soft/80 sm:left-8 sm:top-8">
        Foto botol · 4:5
      </span>

      <svg
        viewBox="0 0 200 400"
        className="absolute left-1/2 top-1/2 h-[68%] -translate-x-1/2 -translate-y-1/2 text-ink/40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        aria-hidden="true"
      >
        {/* tutup */}
        <rect x="76" y="20" width="48" height="30" rx="3" />
        <line x1="76" y1="30" x2="124" y2="30" />
        {/* leher */}
        <path d="M82 50 V88 C82 108 50 120 50 150 V362 C50 374 58 380 70 380 H130 C142 380 150 374 150 362 V150 C150 120 118 108 118 88 V50" />
        {/* label */}
        <rect x="58" y="200" width="84" height="110" fill="#F3EBDD" fillOpacity="0.6" />
        <text
          x="100"
          y="248"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          style={{ fontFamily: "var(--font-serif)", fontSize: 22, fontStyle: "italic" }}
        >
          BK
        </text>
        <line x1="74" y1="262" x2="126" y2="262" />
        <text
          x="100"
          y="284"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          style={{ fontFamily: "var(--font-sans)", fontSize: 8, letterSpacing: 2 }}
        >
          250 ML
        </text>
      </svg>
    </div>
  );
}
