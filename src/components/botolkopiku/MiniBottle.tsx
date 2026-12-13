import Image from "next/image";
import { brand, type Variant } from "@/data/content";
import { accentText } from "@/lib/color";

/**
 * Botol kecil digambar dengan kode (SVG): isi sesuai warna varian, tutup putih,
 * label putih. Kalau foto varian (variant.image) tersedia, foto itu yang dipakai.
 */
export default function MiniBottle({ v, hasPhoto = false, className = "" }: { v: Variant; hasPhoto?: boolean; className?: string }) {
  if (hasPhoto) {
    return <Image src={v.image} alt="" width={300} height={600} className={`object-contain ${className}`} />;
  }
  const ink = accentText(v.accent, brand.colors.brown);
  const words = v.name.split(" ");
  const lines = words.length > 2 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : [v.name];
  const fs = Math.max(9, Math.min(15, 150 / Math.max(...lines.map((l) => l.length))));
  return (
    <svg viewBox="0 0 120 240" aria-hidden className={`aspect-[1/2] ${className}`}>
      <defs>
        <linearGradient id={`g-${v.id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.18" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="234" rx="48" ry="5" fill="#4A2C20" opacity="0.15" />
      {/* badan botol + isi */}
      <path d="M44 52h32v10c0 6 26 14 26 34v122c0 9-6 14-14 14H32c-8 0-14-5-14-14V96c0-20 26-28 26-34z" fill="#fff" opacity="0.55" />
      <path d="M22 88c8-12 22-16 22-20h32c0 4 14 8 22 20v130c0 7-5 11-12 11H34c-7 0-12-4-12-11z" fill={v.liquid} />
      <path d="M44 52h32v10c0 6 26 14 26 34v122c0 9-6 14-14 14H32c-8 0-14-5-14-14V96c0-20 26-28 26-34z" fill={`url(#g-${v.id})`} />
      {/* tutup putih bergerigi */}
      <rect x="40" y="46" width="40" height="8" rx="2" fill="#f1eee9" />
      <rect x="39" y="16" width="42" height="32" rx="4" fill="#fbfaf7" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={42 + i * 4.3} y="19" width="1.4" height="26" fill="#000" opacity="0.06" />
      ))}
      {/* label */}
      <rect x="18" y="118" width="84" height="76" fill="#FFFDF8" />
      <rect x="18" y="121" width="84" height="2.5" fill={v.accent} />
      <rect x="18" y="188" width="84" height="2.5" fill={v.accent} />
      <text x="60" y="137" textAnchor="middle" fontSize="9" fontWeight="600" fill="#4A2C20" className="font-display">
        BotolKopiku
      </text>
      {lines.map((l, i) => (
        <text key={l} x="60" y={158 + i * (fs + 1) - ((lines.length - 1) * (fs + 1)) / 2} textAnchor="middle" fontSize={fs} fontWeight="700" fill={ink} className="font-display">
          {l}
        </text>
      ))}
      <circle cx="54" cy="181" r="1.6" fill={ink} />
      <circle cx="60" cy="181" r="1.6" fill={v.accent} />
      <circle cx="66" cy="181" r="1.6" fill={ink} />
    </svg>
  );
}
