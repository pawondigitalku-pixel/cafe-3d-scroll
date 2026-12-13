export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa-soft">{eyebrow}</p>
      <h2 className="mt-3 text-balance font-display text-[2.125rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {lede && <p className="mt-4 text-pretty text-base leading-relaxed text-cocoa-soft sm:text-lg">{lede}</p>}
    </div>
  );
}
