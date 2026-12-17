"use client";

import { useData, useHydrated, update } from "@/lib/store";

export function DzikirHistory() {
  const { dzikir } = useData();
  const hydrated = useHydrated();
  if (!hydrated || dzikir.history.length === 0) return null;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Riwayat</h2>
        <button className="text-sm text-ink-2 underline underline-offset-4 min-h-11" onClick={() => confirm("Hapus semua riwayat dzikir?") && update((d) => void (d.dzikir.history = []))}>
          Hapus riwayat
        </button>
      </div>
      <ul className="panel divide-y divide-line">
        {dzikir.history.slice(0, 30).map((h) => (
          <li key={h.at} className="flex justify-between px-5 py-3">
            <span>
              <span className="block font-medium">{h.label}</span>
              <span className="block text-sm text-ink-2">{new Date(h.at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</span>
            </span>
            <span className="font-semibold tnum">{h.count}×</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
