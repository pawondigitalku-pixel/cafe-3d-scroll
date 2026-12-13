import Image from "next/image";
import { bottleFallback } from "@/data/content";

type Props = {
  variant: string;
  mode?: "spin" | "front";
  ring?: string;
  ringColor?: string;
  className?: string;
  /** label gambar cadangan (tampil kalau 3D tidak jalan) */
  fallbackAlt?: string;
  eager?: boolean;
};

/**
 * Tempat botol 3D mendarat. Botolnya digambar oleh <BottleStage/>;
 * di sini hanya ada gambar cadangan untuk perangkat tanpa WebGL.
 */
export default function BottleSlot({ variant, mode = "front", ring, ringColor, className = "", fallbackAlt = "", eager = false }: Props) {
  const img = bottleFallback;
  return (
    <div
      data-bottle-slot
      data-variant={variant}
      data-mode={mode}
      data-ring={ring}
      data-ring-color={ringColor}
      className={`${/\babsolute\b/.test(className) ? "" : "relative "}${className}`}
    >
      <Image
        src={img.src}
        alt={fallbackAlt}
        width={img.width}
        height={img.height}
        sizes="320px"
        loading={eager ? "eager" : "lazy"}
        className="bottle-fallback absolute inset-0 m-auto h-[88%] w-auto object-contain drop-shadow-[0_24px_28px_rgba(74,44,32,0.28)] transition-opacity duration-500"
      />
    </div>
  );
}
