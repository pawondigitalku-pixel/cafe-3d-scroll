"use client";

import { useState } from "react";
import { PageHeader, Section } from "@/components/ui";
import { TASBIH_PRESETS } from "@/content/tasbih";
import { update, useData, useHydrated } from "@/lib/store";
import { appToday } from "@/lib/location";
import { Icon } from "@/components/Icon";

export function Tasbih() {
  const { tasbih } = useData().dzikir;
  const hydrated = useHydrated();
  const [vibrate, setVibrate] = useState(true);
  const count = hydrated ? tasbih.count : 0;
  const target = tasbih.target;
  const reached = target > 0 && count >= target;
  const progress = target > 0 ? Math.min(1, (count % (target || 1) || (count ? target : 0)) / target) : 0;

  const tap = () => {
    update((d) => {
      d.dzikir.tasbih.count += 1;
      const c = d.dzikir.tasbih.count;
      if (d.dzikir.tasbih.target && c % d.dzikir.tasbih.target === 0) {
        if (vibrate) navigator.vibrate?.([60, 60, 60]);
      } else if (vibrate) navigator.vibrate?.(8);
    });
  };

  const save = () =>
    update((d) => {
      if (d.dzikir.tasbih.count > 0) {
        d.dzikir.history.unshift({ date: appToday(d.settings, new Date()), label: d.dzikir.tasbih.label, count: d.dzikir.tasbih.count, at: Date.now() });
        d.dzikir.history = d.dzikir.history.slice(0, 200);
      }
      d.dzikir.tasbih.count = 0;
    });

  const R = 118;
  const C = 2 * Math.PI * R;

  return (
    <div>
      <PageHeader title="Tasbih digital" back="/dzikir" />
      <Section className="space-y-5">
        <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1" role="group" aria-label="Pilihan dzikir">
          {TASBIH_PRESETS.map((p) => (
            <button
              key={p.label}
              className="chip shrink-0"
              aria-pressed={tasbih.label === p.label}
              onClick={() =>
                update((d) => {
                  if (d.dzikir.tasbih.label !== p.label && d.dzikir.tasbih.count > 0) {
                    d.dzikir.history.unshift({ date: appToday(d.settings, new Date()), label: d.dzikir.tasbih.label, count: d.dzikir.tasbih.count, at: Date.now() });
                    d.dzikir.tasbih.count = 0;
                  }
                  d.dzikir.tasbih.label = p.label;
                  d.dzikir.tasbih.target = p.target;
                })
              }
            >
              {p.label}
            </button>
          ))}
        </div>

        <button
          onClick={tap}
          className="relative mx-auto grid place-items-center w-full max-w-[300px] aspect-square rounded-full bg-emerald-deep text-on-dark active:scale-[0.985] transition-transform select-none touch-manipulation"
          aria-label={`Tambah hitungan ${tasbih.label}. Saat ini ${count}${target ? ` dari ${target}` : ""}`}
        >
          <svg viewBox="0 0 260 260" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
            <circle cx="130" cy="130" r={R} fill="none" stroke="#A9BDB0" strokeOpacity="0.18" strokeWidth="6" />
            <circle cx="130" cy="130" r={R} fill="none" stroke="#C2A15A" strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} className="transition-[stroke-dashoffset] duration-150" />
          </svg>
          <span className="relative text-center">
            <span className="block text-sm text-on-dark-2">{tasbih.label}</span>
            <span className="block text-7xl font-semibold tnum leading-none my-2" aria-live="polite">
              {count}
            </span>
            <span className="block text-sm text-on-dark-2 tnum">{target ? (reached ? `${Math.floor(count / target)}× ${target} tercapai` : `target ${target}`) : "tanpa target"}</span>
          </span>
        </button>
        <p className="text-center text-sm text-ink-2">Ketuk lingkaran untuk menghitung.</p>

        <div className="flex justify-center gap-2 flex-wrap">
          <button className="btn-quiet" onClick={() => update((d) => void (d.dzikir.tasbih.count = Math.max(0, d.dzikir.tasbih.count - 1)))}>
            <Icon name="minus" size={18} /> Kurangi
          </button>
          <button className="btn-quiet" onClick={() => confirm("Atur ulang hitungan ke 0 tanpa menyimpan?") && update((d) => void (d.dzikir.tasbih.count = 0))}>
            <Icon name="reset" size={18} /> Reset
          </button>
          <button className="btn-primary inline-flex" onClick={save} disabled={count === 0}>
            Simpan ke riwayat
          </button>
        </div>

        <div className="panel p-5 grid sm:grid-cols-2 gap-4">
          <label>
            <span className="label">Target</span>
            <select className="field" value={target} onChange={(e) => update((d) => void (d.dzikir.tasbih.target = Number(e.target.value)))}>
              {[0, 33, 99, 100, 300, 1000].map((n) => (
                <option key={n} value={n}>
                  {n === 0 ? "Tanpa target" : n}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-end gap-3 pb-3">
            <input type="checkbox" className="size-5 accent-[var(--emerald)]" checked={vibrate} onChange={(e) => setVibrate(e.target.checked)} />
            Getar saat menghitung
          </label>
        </div>
      </Section>
    </div>
  );
}
