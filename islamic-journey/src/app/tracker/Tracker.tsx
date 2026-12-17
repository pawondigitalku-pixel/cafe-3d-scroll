"use client";

import { useState } from "react";
import { emptyDay, update, useData, useHydrated, type DayRecord } from "@/lib/store";
import { PRAYER_LABEL } from "@/lib/prayer";
import { appTimeZone, prayerOptions } from "@/lib/location";
import { fardhState, setFardh } from "@/lib/tracker";
import { addDays, calendarNoon, lastLocalDates, localDate } from "@/lib/zoned";
import { FARDH_KEYS, SUNNAH, dayScore, summarize, type DayScore } from "@/lib/stats";
import { PageHeader, ProgressBar, Section, useNow } from "@/components/ui";
import { Premium } from "@/components/Premium";
import { Icon } from "@/components/Icon";

const DAY_FMT = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long" });
const SHORT_FMT = new Intl.DateTimeFormat("id-ID", { weekday: "narrow" });

export function Tracker() {
  return (
    <div>
      <PageHeader
        title="Ibadah tracker"
        lead="Catatan pribadi untuk membantu Anda menjaga kebiasaan baik. Angka di sini bukan ukuran keimanan, dan hanya Anda yang melihatnya."
      />
      <Premium feature="tracker">
        <TrackerBody />
      </Premium>
    </div>
  );
}

function TrackerBody() {
  const now = useNow(60_000);
  const hydrated = useHydrated();
  const data = useData();
  const [offset, setOffset] = useState(0);

  if (!now || !hydrated) return <Section><div className="h-96 rounded-2xl bg-paper-2 animate-pulse" /></Section>;

  // Tanggal mengikuti zona lokasi. Kunci tracker = tanggal jadwal salat (prayer_date).
  const opts = prayerOptions(data.settings);
  const tz = appTimeZone(data.settings);
  const today = localDate(tz, now);
  const key = addDays(today, -offset);
  const day = calendarNoon(key);
  const rec: DayRecord = { ...emptyDay(), ...data.tracker[key] };
  const fromQuran = data.quran.readLog[key] ?? 0;

  const edit = (fn: (r: DayRecord) => void) =>
    update((d) => {
      const r = { ...emptyDay(), ...d.tracker[key] };
      r.fardh = { ...r.fardh };
      r.sunnah = { ...r.sunnah };
      fn(r);
      d.tracker[key] = r;
    });

  const week = lastLocalDates(today, 7).map((k) => dayScore(data, k));
  const month = lastLocalDates(today, 30).map((k) => dayScore(data, k));
  const fardh = FARDH_KEYS.map((k) => ({ k, ...fardhState(data.tracker, k, key, now, opts) }));
  const carriedIsha = fardh.find((f) => f.k === "isha" && f.date !== key);
  const w = summarize(week);
  const m = summarize(month);

  return (
    <div className="space-y-6">
      <Section>
        <div className="flex items-center justify-between gap-2 panel px-2 py-1.5">
          <button className="grid place-items-center size-11 rounded-full hover:bg-paper-2 disabled:opacity-30" onClick={() => setOffset((o) => Math.min(o + 1, 60))} aria-label="Hari sebelumnya" disabled={offset >= 60}>
            <Icon name="back" />
          </button>
          <p className="font-semibold text-center" aria-live="polite">
            {offset === 0 ? "Hari ini" : offset === 1 ? "Kemarin" : DAY_FMT.format(day)}
            {offset < 2 && <span className="block text-sm font-normal text-ink-2">{DAY_FMT.format(day)}</span>}
          </p>
          <button className="grid place-items-center size-11 rounded-full hover:bg-paper-2 disabled:opacity-30" onClick={() => setOffset((o) => Math.max(o - 1, 0))} aria-label="Hari berikutnya" disabled={offset === 0}>
            <Icon name="chevron" />
          </button>
        </div>
      </Section>

      <Section>
        <fieldset className="panel p-5">
          <legend className="sr-only">Salat wajib</legend>
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">Salat wajib</h2>
            <span className="text-sm text-ink-2 tnum">{FARDH_KEYS.filter((k) => rec.fardh[k]).length}/5</span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {fardh.map(({ k, done }) => (
              <CheckTile
                key={k}
                label={PRAYER_LABEL[k]}
                checked={done}
                onChange={(v) => update((d) => void setFardh(d.tracker, k, key, new Date(), opts, v, tz))}
              />
            ))}
          </div>
          {carriedIsha && (
            <p className="mt-3 text-sm text-ink-2">
              Sebelum Subuh, petak Isya mencatat Isya {DAY_FMT.format(calendarNoon(carriedIsha.date))} yang waktunya masih berlangsung.
            </p>
          )}
        </fieldset>
      </Section>

      <Section>
        <fieldset className="panel p-5">
          <legend className="sr-only">Salat sunnah</legend>
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">Salat sunnah</h2>
            <span className="text-sm text-ink-2">target {data.targets.sunnahPerDay} per hari</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {SUNNAH.map((s) => (
              <button key={s.id} className="chip" aria-pressed={Boolean(rec.sunnah[s.id])} onClick={() => edit((r) => void (r.sunnah[s.id] = !r.sunnah[s.id]))}>
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>
      </Section>

      <Section>
        <div className="panel p-5 space-y-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">Tilawah</h2>
            <span className="text-sm text-ink-2 tnum">
              {rec.tilawah + fromQuran} / {data.quran.dailyTargetAyah} ayat
            </span>
          </div>
          <ProgressBar value={(rec.tilawah + fromQuran) / Math.max(1, data.quran.dailyTargetAyah)} label="Progres tilawah" />
          <p className="text-sm text-ink-2">
            {fromQuran} ayat tercatat otomatis dari pembaca Al-Qur&apos;an. Tambahkan bacaan dari mushaf cetak di bawah.
          </p>
          <div className="flex items-center gap-2">
            <button className="btn-quiet !px-0 size-11" aria-label="Kurangi 1 ayat" onClick={() => edit((r) => void (r.tilawah = Math.max(0, r.tilawah - 1)))}>
              <Icon name="minus" size={18} />
            </button>
            <label className="sr-only" htmlFor="tilawah-manual">Ayat dari mushaf cetak</label>
            <input
              id="tilawah-manual"
              type="number"
              inputMode="numeric"
              min={0}
              max={6236}
              className="field !w-24 text-center tnum"
              value={rec.tilawah}
              onChange={(e) => {
                const v = Math.max(0, Math.min(6236, Math.floor(Number(e.target.value) || 0)));
                edit((r) => void (r.tilawah = v));
              }}
            />
            <button className="btn-quiet !px-0 size-11" aria-label="Tambah 1 ayat" onClick={() => edit((r) => void (r.tilawah = Math.min(6236, r.tilawah + 1)))}>
              <Icon name="plus" size={18} />
            </button>
            <span className="text-sm text-ink-2">ayat manual</span>
          </div>
        </div>
      </Section>

      <Section>
        <div className="panel px-5 py-2 divide-y divide-line">
          <RowCheck label="Dzikir pagi/petang atau setelah salat" checked={rec.dzikir} onChange={(v) => edit((r) => void (r.dzikir = v))} />
          <RowCheck label="Sedekah" checked={rec.sedekah} onChange={(v) => edit((r) => void (r.sedekah = v))} />
          <RowCheck label="Puasa sunnah" checked={rec.puasa} onChange={(v) => edit((r) => void (r.puasa = v))} />
        </div>
      </Section>

      <Section>
        <h2 className="font-semibold mb-3">7 hari terakhir</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Stat value={`${Math.round(w.fardhRate * 100)}%`} label="salat wajib tercatat" />
          <Stat value={`${w.streak}`} label="hari lengkap berturut-turut" />
          <Stat value={`${w.tilawah}`} label="ayat dibaca" />
          <Stat value={`${w.sunnah}`} label="salat sunnah" />
        </div>
        <WeekBars scores={week} />
      </Section>

      <Section>
        <h2 className="font-semibold mb-3">30 hari terakhir</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Stat value={`${m.fullFardhDays}`} label="hari 5 salat lengkap" />
          <Stat value={`${m.tilawah}`} label="ayat dibaca" />
          <Stat value={`${m.dzikirDays}`} label="hari berdzikir" />
          <Stat value={`${m.sedekahDays} · ${m.puasaDays}`} label="hari sedekah · puasa" />
        </div>
        <Consistency scores={month} />
      </Section>

      <Section>
        <Targets />
      </Section>
    </div>
  );
}

function CheckTile({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className={`flex flex-col items-center gap-1.5 rounded-xl py-3 cursor-pointer border transition-colors ${checked ? "bg-emerald text-on-dark border-emerald" : "border-line hover:bg-paper-2"}`}>
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className={`grid place-items-center size-7 rounded-full border-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-brass ${checked ? "border-brass bg-brass text-emerald-deep" : "border-line"}`}>
        {checked && <Icon name="check" size={16} strokeWidth={2.4} />}
      </span>
      <span className="text-xs sm:text-sm font-medium">{label}</span>
    </label>
  );
}

function RowCheck({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-4 min-h-14 cursor-pointer">
      <span className="font-medium">{label}</span>
      <input type="checkbox" className="size-6 accent-[var(--emerald)]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="panel p-4">
      <p className="text-2xl font-semibold tnum">{value}</p>
      <p className="text-sm text-ink-2 leading-snug">{label}</p>
    </div>
  );
}

function WeekBars({ scores }: { scores: DayScore[] }) {
  return (
    <figure className="panel p-5 mt-2">
      <figcaption className="text-sm text-ink-2 mb-3">Salat wajib per hari</figcaption>
      <div className="flex items-end gap-2 h-28" role="img" aria-label={`Salat wajib 7 hari: ${scores.map((s) => s.fardh).join(", ")}`}>
        {scores.map((s) => {
          const d = calendarNoon(s.key);
          return (
            <div key={s.key} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-xs tnum text-ink-2">{s.fardh}</span>
              <div className="w-full max-w-9 rounded-md bg-paper-2 flex-1 flex items-end overflow-hidden">
                <div className={`w-full rounded-md ${s.fardh === 5 ? "bg-emerald" : "bg-sage"}`} style={{ height: `${(s.fardh / 5) * 100}%` }} />
              </div>
              <span className="text-xs text-ink-2">{SHORT_FMT.format(d)}</span>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

/** Kisi 30 hari: makin pekat makin banyak salat wajib tercatat. */
function Consistency({ scores }: { scores: DayScore[] }) {
  const shade = ["bg-paper-2", "bg-sage/25", "bg-sage/45", "bg-sage/70", "bg-sage", "bg-emerald"];
  return (
    <figure className="panel p-5 mt-2">
      <figcaption className="text-sm text-ink-2 mb-3">Grafik konsistensi salat wajib</figcaption>
      <ol className="grid grid-cols-10 gap-1.5">
        {scores.map((s) => (
          <li key={s.key} title={`${s.key}: ${s.fardh}/5`} className={`aspect-square rounded-md ${shade[s.fardh]}`}>
            <span className="sr-only">
              {s.key}: {s.fardh} dari 5
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-ink-2" aria-hidden="true">
        0 {shade.map((c) => <span key={c} className={`size-3 rounded-sm ${c}`} />)} 5
      </div>
    </figure>
  );
}

function Targets() {
  const { targets, quran } = useData();
  const num = (v: string, max: number) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));
  return (
    <div className="panel p-5 space-y-4">
      <h2 className="font-semibold">Target harian</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        <label>
          <span className="label">Tilawah (ayat)</span>
          <input type="number" inputMode="numeric" className="field" min={1} max={6236} value={quran.dailyTargetAyah} onChange={(e) => update((d) => void (d.quran.dailyTargetAyah = Math.max(1, num(e.target.value, 6236))))} />
        </label>
        <label>
          <span className="label">Salat sunnah</span>
          <input type="number" inputMode="numeric" className="field" min={0} max={20} value={targets.sunnahPerDay} onChange={(e) => update((d) => void (d.targets.sunnahPerDay = num(e.target.value, 20)))} />
        </label>
        <label>
          <span className="label">Dzikir (hitungan)</span>
          <input type="number" inputMode="numeric" className="field" min={0} max={100000} value={targets.dzikirCount} onChange={(e) => update((d) => void (d.targets.dzikirCount = num(e.target.value, 100000)))} />
        </label>
      </div>
    </div>
  );
}
