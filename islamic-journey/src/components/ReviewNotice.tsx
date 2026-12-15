import { CONTENT_REVIEW } from "@/content/types";

/** Tampil hanya selama konten doa/dzikir belum ditandai terverifikasi oleh peninjau. */
export function ReviewNotice() {
  if (CONTENT_REVIEW.status === "terverifikasi") return null;
  return (
    <p className="rounded-xl border border-brass/50 bg-brass/10 px-4 py-3 text-sm">
      Konten ini sedang ditinjau ulang. Bila menemukan kekeliruan, laporkan lewat halaman bantuan.
    </p>
  );
}
