"use client";
import { useId, type CSSProperties, type ReactNode } from "react";
import type { LookTone } from "@/data/maison";

export function BottleGlyph({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 48" className={className} style={style} aria-hidden="true">
      <circle cx="20" cy="7" r="5" fill="currentColor" />
      <rect x="16.5" y="11.5" width="7" height="3" fill="currentColor" />
      <rect x="5" y="15" width="30" height="31" rx="9" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <rect x="11" y="25" width="18" height="12" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

/** Text running round a circle. */
export function CircleText({
  text,
  size = 200,
  className = "",
  fontSize = 11,
  style,
}: {
  text: string;
  size?: number;
  className?: string;
  fontSize?: number;
  style?: CSSProperties;
}) {
  const id = useId().replace(/:/g, "");
  const r = size / 2 - fontSize;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} style={style} aria-hidden="true">
      <defs>
        <path
          id={`c${id}`}
          d={`M ${size / 2},${size / 2} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`}
        />
      </defs>
      <text fill="currentColor" style={{ fontSize, letterSpacing: "0.18em" }}>
        <textPath href={`#c${id}`} textLength={2 * Math.PI * r - 4} lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

/** Scalloped “wax seal” badge with circular copy, used behind the hero bottle. */
export function Sunburst({ text, className = "", style }: { text: string; className?: string; style?: CSSProperties }) {
  const id = useId().replace(/:/g, "");
  const N = 28;
  const pts: string[] = [];
  for (let i = 0; i < N * 2; i++) {
    const a = (i / (N * 2)) * Math.PI * 2;
    const rr = i % 2 === 0 ? 500 : 462;
    pts.push(`${(500 + Math.cos(a) * rr).toFixed(2)},${(500 + Math.sin(a) * rr).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 1000 1000" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`g${id}`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#7a2531" />
          <stop offset="70%" stopColor="#5e1824" />
          <stop offset="100%" stopColor="#4a121c" />
        </radialGradient>
        <path id={`t${id}`} d="M 500,500 m -390,0 a 390,390 0 1,1 780,0 a 390,390 0 1,1 -780,0" />
        <path id={`s${id}`} d="M 500,500 m -300,0 a 300,300 0 1,1 600,0 a 300,300 0 1,1 -600,0" />
      </defs>
      <polygon points={pts.join(" ")} fill={`url(#g${id})`} />
      <circle cx="500" cy="500" r="438" fill="none" stroke="#c8a255" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="500" cy="500" r="340" fill="none" stroke="#f3ece2" strokeOpacity="0.18" strokeWidth="1" />
      <text fill="#f3ece2" opacity="0.92" style={{ fontSize: 46, letterSpacing: "0.12em", fontFamily: "var(--font-bodoni)" }}>
        <textPath href={`#t${id}`} textLength={2 * Math.PI * 390 - 10} lengthAdjust="spacing">
          {text + text}
        </textPath>
      </text>
      <text fill="#c8a255" opacity="0.7" style={{ fontSize: 15, letterSpacing: "0.5em", fontFamily: "var(--font-manrope)" }}>
        <textPath href={`#s${id}`} textLength={2 * Math.PI * 300 - 10} lengthAdjust="spacing">
          {"MAISON D'EXTRAITS ✦ UZÈS ✦ COLLECTION N°1 ✦ MAISON D'EXTRAITS ✦ UZÈS ✦ COLLECTION N°1 ✦ "}
        </textPath>
      </text>
    </svg>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${className}`}>{children}</p>;
}

/** Painted placeholder art: layered gradients + a bottle silhouette. Swap for photos via `image`. */
export function Art({ tone, image, label, className = "" }: { tone: LookTone; image?: string; label?: string; className?: string }) {
  if (image)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt={label ?? ""} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  const bg: Record<LookTone, string> = {
    night:
      "radial-gradient(60% 45% at 50% 62%, rgba(230,150,40,.55), transparent 70%), radial-gradient(120% 80% at 20% 0%, #3a0f18, #120708 70%)",
    skin:
      "radial-gradient(70% 60% at 65% 35%, #f3c9a8, transparent 70%), radial-gradient(90% 90% at 20% 90%, #d89a7a, transparent 70%), linear-gradient(160deg,#f6dcc6,#c98a6c)",
    atelier:
      "repeating-linear-gradient(92deg, rgba(0,0,0,.18) 0 2px, transparent 2px 9px), repeating-linear-gradient(88deg, rgba(255,210,160,.07) 0 1px, transparent 1px 23px), linear-gradient(180deg,#6b4026,#3b2114)",
    campaign:
      "conic-gradient(from 200deg at 50% 70%, #c8a255, #5e1824, #c8a255, #e7c98a, #5e1824, #c8a255), #5e1824",
    dusk:
      "radial-gradient(50% 40% at 50% 55%, rgba(255,200,110,.9), rgba(224,146,31,.5) 40%, transparent 72%), linear-gradient(180deg,#2b0d12,#6e1f2a 60%,#c27a2c)",
  };
  const ink = tone === "skin" ? "rgba(94,24,36,.55)" : "rgba(243,236,226,.75)";
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: bg[tone] }} role="img" aria-label={label}>
      <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay grain-static" />
      <BottleGlyph className="absolute left-1/2 top-[56%] h-[34%] -translate-x-1/2 -translate-y-1/2" style={{ color: ink }} />
    </div>
  );
}
