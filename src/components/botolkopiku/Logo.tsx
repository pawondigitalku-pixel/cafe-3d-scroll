import Image from "next/image";
import { brand } from "@/data/content";

export default function Logo({ className = "" }: { className?: string }) {
  if (brand.logo.src) {
    return (
      <Image
        src={brand.logo.src}
        alt={brand.logo.alt}
        width={brand.logo.width}
        height={brand.logo.height}
        className={`h-9 w-auto ${className}`}
        priority
      />
    );
  }
  // Sementara: wordmark teks sampai file logo diisi di content.ts
  return (
    <span className={`font-display text-2xl font-semibold tracking-tight text-cocoa ${className}`}>
      {brand.name}
    </span>
  );
}
