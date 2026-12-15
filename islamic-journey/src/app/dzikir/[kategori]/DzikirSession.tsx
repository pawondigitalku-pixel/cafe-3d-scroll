"use client";

import { DZIKIR } from "@/content/dzikir";
import { PageHeader, Section, ProgressBar } from "@/components/ui";
import { BacaanCard } from "@/components/Bacaan";
import { ReviewNotice } from "@/components/ReviewNotice";
import { update, useData, useHydrated } from "@/lib/store";
import { dateKey } from "@/lib/hijri";
import { Icon } from "@/components/Icon";

export function DzikirSession({ id }: { id: string }) {
  const kat = DZIKIR.find((k) => k.id === id)!;
  const data = useData();
  const hydrated = useHydrated();
  const today = dateKey(new Date());
  const sessKey = `${today}:${id}`;
  const counts = (hydrated && data.dzikir.session[sessKey]) || {};
  const done = kat.items.filter((b) => (counts[b.id] ?? 0) >= (b.count ?? 1)).length;

  const tap = (itemId: string, target: number) =>
    update((d) => {
      const s = (d.dzikir.session[sessKey] ??= {});
      s[itemId] = Math.min(target, (s[itemId] ?? 0) + 1);
      // Simpan hanya 14 hari terakhir.
      for (const k of Object.keys(d.dzikir.session)) if (k.slice(0, 10) < dateKey(new Date(Date.now() - 14 * 86400_000))) delete d.dzikir.session[k];
      const allDone = kat.items.every((b) => (s[b.id] ?? 0) >= (b.count ?? 1));
      if (allDone) {
        const day = (d.tracker[today] ??= { fardh: {}, sunnah: {}, tilawah: 0, dzikir: false, sedekah: false, puasa: false });
        day.dzikir = true;
        if (!d.dzikir.history.some((h) => h.date === today && h.label === kat.title)) {
          d.dzikir.history.unshift({ date: today, label: kat.title, count: kat.items.length, at: Date.now() });
          d.dzikir.history = d.dzikir.history.slice(0, 200);
        }
      }
    });

  const reset = () => update((d) => void delete d.dzikir.session[sessKey]);

  return (
    <div>
      <PageHeader title={kat.title} back="/dzikir">
        <button className="btn-quiet !min-h-10 text-sm" onClick={reset}>
          <Icon name="reset" size={16} /> Ulangi
        </button>
      </PageHeader>
      <Section className="space-y-3 pb-4">
        <div className="sticky top-0 z-10 bg-paper py-2 space-y-1.5">
          <p className="text-sm text-ink-2 tnum">
            {done} dari {kat.items.length} bacaan selesai
          </p>
          <ProgressBar value={done / kat.items.length} label="Progres dzikir" />
        </div>
        <ReviewNotice />
      </Section>
      <Section className="space-y-3">
        {kat.items.map((b) => {
          const target = b.count ?? 1;
          const c = counts[b.id] ?? 0;
          const complete = c >= target;
          return (
            <BacaanCard
              key={b.id}
              b={b}
              action={
                <button
                  onClick={() => tap(b.id, target)}
                  disabled={complete}
                  className={`shrink-0 mt-3 min-w-24 min-h-12 rounded-full px-4 font-semibold tnum ${complete ? "bg-sage/20 text-ink-2" : "bg-emerald text-on-dark hover:bg-emerald-deep"}`}
                  aria-label={complete ? `${b.title} selesai` : `Hitung ${b.title}, ${c} dari ${target}`}
                >
                  {complete ? "Selesai" : `${c} / ${target}`}
                </button>
              }
            />
          );
        })}
        {done === kat.items.length && (
          <p role="status" className="rounded-2xl bg-emerald text-on-dark p-5 text-center font-semibold">
            {kat.title} hari ini sudah lengkap dan tercatat.
          </p>
        )}
      </Section>
    </div>
  );
}
