import { PENDING_MESSAGE } from "@/content/policy";
import { Icon } from "./Icon";

/** Empty state untuk bacaan yang disembunyikan karena belum lolos verifikasi sumber. */
export function PendingContent({ hidden, children }: { hidden: number; children?: React.ReactNode }) {
  if (hidden <= 0) return null;
  return (
    <div role="status" className="rounded-2xl border border-line bg-card p-5 flex gap-4 items-start">
      <span className="shrink-0 grid place-items-center size-10 rounded-full bg-paper-2 text-sage">
        <Icon name="search" size={18} />
      </span>
      <div className="space-y-1.5">
        <p className="font-semibold">Menunggu verifikasi</p>
        <p className="text-sm text-ink-2">{PENDING_MESSAGE}</p>
        {children}
      </div>
    </div>
  );
}
