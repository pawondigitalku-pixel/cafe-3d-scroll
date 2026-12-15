"use client";

import { useMemo, useState } from "react";
import { PageHeader, Section, Empty } from "@/components/ui";
import { BacaanCard } from "@/components/Bacaan";
import { DOA } from "@/content/doa";
import { ReviewNotice } from "@/components/ReviewNotice";
import { Icon } from "@/components/Icon";

export function DoaList() {
  const [cat, setCat] = useState("semua");
  const [q, setQ] = useState("");
  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    return DOA.filter((c) => cat === "semua" || c.id === cat)
      .map((c) => ({ ...c, items: c.items.filter((b) => !term || `${b.title} ${b.latin ?? ""} ${b.arti ?? ""}`.toLowerCase().includes(term)) }))
      .filter((c) => c.items.length);
  }, [cat, q]);

  return (
    <div>
      <PageHeader title="Doa harian" lead="Setiap doa disertai teks Arab, latin, terjemahan, dan sumbernya." />
      <Section className="space-y-3 pb-4">
        <ReviewNotice />
        <label className="relative block">
          <span className="sr-only">Cari doa</span>
          <Icon name="search" size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-2" />
          <input type="search" className="field !pl-10" placeholder="Cari doa, mis. makan atau bepergian" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1" role="tablist" aria-label="Kategori doa">
          <button role="tab" aria-selected={cat === "semua"} className="chip shrink-0" onClick={() => setCat("semua")}>
            Semua
          </button>
          {DOA.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className="chip shrink-0" onClick={() => setCat(c.id)}>
              {c.title}
            </button>
          ))}
        </div>
      </Section>
      <Section className="space-y-8">
        {items.length === 0 && <Empty title="Doa tidak ditemukan">Coba kata lain, misalnya &quot;tidur&quot; atau &quot;rumah&quot;.</Empty>}
        {items.map((c) => (
          <div key={c.id} className="space-y-3">
            <h2 className="text-lg font-semibold">{c.title}</h2>
            {c.items.map((b) => (
              <BacaanCard key={b.id} b={b} />
            ))}
          </div>
        ))}
      </Section>
    </div>
  );
}
