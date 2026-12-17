"use client";

import { useState } from "react";
import { update, useData, useHydrated, type JournalEntry } from "@/lib/store";
import { appToday } from "@/lib/location";
import { PageHeader, Section, Empty } from "@/components/ui";
import { Premium } from "@/components/Premium";
import { Icon } from "@/components/Icon";

const KINDS: { id: JournalEntry["kind"]; label: string; hint: string }[] = [
  { id: "refleksi", label: "Refleksi", hint: "Apa yang disyukuri hari ini? Apa yang ingin diperbaiki?" },
  { id: "tadabbur", label: "Tadabbur", hint: "Ayat yang direnungkan dan pelajaran yang diambil." },
  { id: "target", label: "Target", hint: "Kebiasaan baik yang ingin dibangun." },
];

const DATE_FMT = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" });

function newEntry(kind: JournalEntry["kind"], date: string): JournalEntry {
  return { id: crypto.randomUUID(), date, kind, title: "", body: "", at: Date.now() };
}

export function Jurnal() {
  return (
    <div>
      <PageHeader title="Jurnal" lead="Catatan refleksi, tadabbur, dan target pribadi. Tersimpan di perangkat Anda." />
      <Premium feature="journal">
        <JurnalBody />
      </Premium>
    </div>
  );
}

function JurnalBody() {
  const hydrated = useHydrated();
  const { journal, settings } = useData();
  const [filter, setFilter] = useState<JournalEntry["kind"] | "semua">("semua");
  const [editing, setEditing] = useState<JournalEntry | null>(null);

  if (!hydrated) return <Section><div className="h-60 rounded-2xl bg-paper-2 animate-pulse" /></Section>;

  const list = [...journal].sort((a, b) => b.at - a.at).filter((e) => filter === "semua" || e.kind === filter);
  const targets = journal.filter((e) => e.kind === "target");
  const done = targets.filter((e) => e.done).length;

  const startNew = (kind: JournalEntry["kind"]) => setEditing(newEntry(kind, appToday(settings, new Date())));

  return (
    <div className="space-y-6">
      <Section>
        <div className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <button key={k.id} className="btn-quiet" onClick={() => startNew(k.id)}>
              <Icon name="plus" size={16} /> {k.label}
            </button>
          ))}
        </div>
      </Section>

      {editing && (
        <Section>
          <Editor entry={editing} onClose={() => setEditing(null)} />
        </Section>
      )}

      {targets.length > 0 && (
        <Section>
          <div className="panel p-5">
            <h2 className="font-semibold">Evaluasi kebiasaan baik</h2>
            <p className="text-sm text-ink-2 mt-1">
              {done} dari {targets.length} target sudah Anda tandai tercapai.
            </p>
          </div>
        </Section>
      )}

      <Section>
        <div className="flex gap-2 mb-3 overflow-x-auto" role="group" aria-label="Saring catatan">
          {(["semua", ...KINDS.map((k) => k.id)] as const).map((f) => (
            <button key={f} className="chip capitalize" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <Empty title="Belum ada catatan">Mulai dengan satu kalimat syukur hari ini.</Empty>
        ) : (
          <ul className="space-y-2">
            {list.map((e) => (
              <li key={e.id} className="panel p-5">
                <div className="flex items-start gap-3">
                  {e.kind === "target" && (
                    <input
                      type="checkbox"
                      aria-label={`Tandai tercapai: ${e.title}`}
                      className="mt-1 size-5 accent-[var(--emerald)]"
                      checked={Boolean(e.done)}
                      onChange={(ev) => update((d) => void (d.journal = d.journal.map((x) => (x.id === e.id ? { ...x, done: ev.target.checked } : x))))}
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-wider text-ink-2">
                      {e.kind} · {DATE_FMT.format(new Date(`${e.date}T12:00:00`))}
                      {e.ref && ` · ${e.ref}`}
                    </p>
                    <p className={`font-semibold mt-0.5 ${e.done ? "line-through text-ink-2" : ""}`}>{e.title || "(tanpa judul)"}</p>
                    {e.body && <p className="text-ink-2 mt-1 whitespace-pre-line">{e.body}</p>}
                  </div>
                  <button className="text-sm underline underline-offset-4 min-h-11 px-1" onClick={() => setEditing(e)}>Ubah</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}

function Editor({ entry, onClose }: { entry: JournalEntry; onClose: () => void }) {
  const [e, setE] = useState(entry);
  const kind = KINDS.find((k) => k.id === e.kind)!;
  const exists = useData().journal.some((x) => x.id === e.id);

  const save = (ev: React.FormEvent) => {
    ev.preventDefault();
    const clean = { ...e, title: e.title.trim().slice(0, 120), body: e.body.slice(0, 5000), ref: e.ref?.trim().slice(0, 40) || undefined, at: Date.now() };
    update((d) => {
      d.journal = exists ? d.journal.map((x) => (x.id === clean.id ? clean : x)) : [...d.journal, clean];
    });
    onClose();
  };

  return (
    <form onSubmit={save} className="panel p-5 space-y-4">
      <p className="font-semibold">{exists ? "Ubah" : "Catatan baru"}: {kind.label}</p>
      <label className="block">
        <span className="label">Judul</span>
        <input className="field" maxLength={120} value={e.title} onChange={(x) => setE({ ...e, title: x.target.value })} required />
      </label>
      {e.kind === "tadabbur" && (
        <label className="block">
          <span className="label">Ayat (mis. QS. Al-Insyirah: 5–6)</span>
          <input className="field" maxLength={40} value={e.ref ?? ""} onChange={(x) => setE({ ...e, ref: x.target.value })} />
        </label>
      )}
      <label className="block">
        <span className="label">{kind.hint}</span>
        <textarea className="field py-3 min-h-32" maxLength={5000} value={e.body} onChange={(x) => setE({ ...e, body: x.target.value })} />
      </label>
      <div className="flex flex-wrap gap-2">
        <button className="btn-primary inline-flex">Simpan</button>
        <button type="button" className="btn-quiet" onClick={onClose}>Batal</button>
        {exists && (
          <button
            type="button"
            className="ml-auto text-danger font-medium min-h-11 inline-flex items-center gap-1"
            onClick={() => {
              if (!confirm("Hapus catatan ini?")) return;
              update((d) => void (d.journal = d.journal.filter((x) => x.id !== e.id)));
              onClose();
            }}
          >
            <Icon name="trash" size={18} /> Hapus
          </button>
        )}
      </div>
    </form>
  );
}
