import type { Variant } from "@/data/content";

/**
 * Ilustrasi botol bulat 250 ml (tutup hitam, label putih) mengikuti botol asli.
 * Dipakai di kartu varian sampai foto tiap botol tersedia.
 */
export default function Bottle({
  variant,
  className = "",
}: {
  variant: Pick<Variant, "id" | "name" | "accent" | "liquid">;
  className?: string;
}) {
  const words = variant.name.replace("Kopi Susu ", "").toUpperCase().split(" ");
  const lines = words.length > 2 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : [words.join(" ")];
  return (
    <svg viewBox="0 0 120 200" className={className} aria-hidden="true">
      {/* tutup */}
      <rect x="37" y="4" width="46" height="28" rx="6" fill="#1B1816" />
      {[45, 53, 61, 69, 77].map((x) => (
        <rect key={x} x={x - 1} y="8" width="2" height="20" rx="1" fill="#000" opacity="0.35" />
      ))}
      <rect x="43" y="31" width="34" height="9" fill="#EFE8DF" />
      {/* badan & isi */}
      <path
        d="M43 40 C 22 47, 12 60, 12 86 V172 a22 22 0 0 0 22 22 h52 a22 22 0 0 0 22 -22 V86 C108 60 98 47 77 40 Z"
        fill={variant.liquid}
      />
      <path d="M26 70 C 22 80, 21 95, 21 110" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* label */}
      <rect x="13" y="96" width="94" height="72" rx="2" fill="#FFFFFF" />
      <text x="60" y="121" textAnchor="middle" fill="#2B1D16" style={{ font: "700 15px var(--font-display)", letterSpacing: "-0.5px" }}>
        Botol
      </text>
      <text x="60" y="136" textAnchor="middle" fill="#2B1D16" style={{ font: "700 15px var(--font-display)", letterSpacing: "-0.5px" }}>
        Kopiku
      </text>
      {lines.map((l, i) => (
        <text key={l} x="60" y={148 + i * 8} textAnchor="middle" fill={variant.accent} style={{ font: "700 6.5px var(--font-sans)" }}>
          {l}
        </text>
      ))}
      <rect x="30" y={lines.length > 1 ? 160 : 153} width="60" height="2.5" rx="1" fill={variant.accent} opacity="0.7" />
    </svg>
  );
}
