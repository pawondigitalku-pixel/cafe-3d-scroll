"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { update, useData, useHydrated, type RamadanDay } from "@/lib/store";
import { formatCountdown, formatTime, scheduleOn } from "@/lib/prayer";
import { appToday, prayerOptions } from "@/lib/location";
import { calendarNoon } from "@/lib/zoned";
import { gregorianDaysOfHijriMonth, toHijri } from "@/lib/hijri";
import { keyOf } from "@/lib/stats";
import { TOTAL_AYAH } from "@/lib/quran";
import { PageHeader, ProgressBar, Section, useNow } from "@/components/ui";
import { Premium } from "@/components/Premium";
import { LocationPicker } from "@/components/LocationPicker";

const DATE_FMT = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });
const WEEKDAY_FMT = new Intl.DateTimeFormat("id-ID", { weekday: "short" });
const RP = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

export function Ramadan() {
  const now = useNow(1000);
  const hydrated = useHydrated();
  const data = useData();
  const { settings } = data;
  const loc = settings.location;

  // "Hari ini" menurut tanggal di lokasi; tanggal Masehi diwakili siang hari tanggal itu.
  const todayKey = now ? appToday(settings, now) : "";
  const hijriToday = todayKey ? toHijri(calendarNoon(todayKey), settings.hijriOffset) : null;
  const year = hijriToday ? (hijriToday.month <= 9 ? hijriToday.year : hijriToday.year + 1) : 0;

  const days = useMemo(
    () => (year ? gregorianDaysOfHijriMonth(year, 9, settings.hijriOffset, calendarNoon(todayKey)) : []),
    [year, settings.hijriOffset, todayKey],
  );
  const opts = prayerOptions(settings);
  const schedules = useMemo(() => (opts ? days.map((d) => scheduleOn(keyOf(d), opts)) : []), [days, opts?.lat, opts?.lng, opts?.tz, opts?.method, opts?.madhab, opts?.adjust]); // eslint-disable-line react-hooks/exhaustive-deps

  const todayIndex = days.findIndex((d) => keyOf(d) === todayKey);
  const inRamadan = todayIndex >= 0;
  const [picked, setPicked] = useState<number | null>(null);
  const selected = picked ?? (inRamadan ? todayIndex : 0);

  if (!now || !hydrated || !days.length) {
    return (
      <div>
        <PageHeader title="Ramadan Center" />
        <Section><div className="h-72 rounded-2xl bg-paper-2 animate-pulse" /></Section>
      </div>
    );
  }

  const start = days[0];
  const todaySchedule = inRamadan ? schedules[todayIndex] : null;

  return (
    <div>
      <div className="bg-emerald-deep text-on-dark">
        <div className="max-w-3xl mx-auto px-5 pt-6 pb-7">
          <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">Ramadan {year} H</h1>
          <p className="text-on-dark-2 text-sm mt-1">
            {DATE_FMT.format(start)} – {DATE_FMT.format(days[days.length - 1])} {days[days.length - 1].getFullYear()} · perkiraan kalender Umm al-Qura
          </p>
          <div className="mt-6">
            {inRamadan && todaySchedule ? (
              now < todaySchedule.maghrib ? (
                <Countdown label={`Hari ke-${todayIndex + 1} · menuju berbuka`} ms={todaySchedule.maghrib.getTime() - now.getTime()} at={formatTime(todaySchedule.maghrib, opts!.tz)} />
              ) : schedules[todayIndex + 1] ? (
                <Countdown label="Menuju imsak besok" ms={schedules[todayIndex + 1].imsak.getTime() - now.getTime()} at={formatTime(schedules[todayIndex + 1].imsak, opts!.tz)} />
              ) : (
                <p className="text-lg">Hari terakhir Ramadan. Semoga Allah menerima amal kita.</p>
              )
            ) : inRamadan ? (
              <p>Atur lokasi untuk melihat waktu berbuka.</p>
            ) : (
              <p className="text-lg">
                <span className="text-brass font-semibold tnum">{Math.max(0, Math.ceil((start.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400_000))} hari</span> lagi menuju 1 Ramadan.
              </p>
            )}
          </div>
        </div>
      </div>

      <Section className="pt-5">
        <p className="text-sm text-ink-2">
          Awal Ramadan di Indonesia ditetapkan lewat sidang isbat Kementerian Agama. Bila berbeda satu hari, sesuaikan di{" "}
          <Link href="/pengaturan#hijriah" className="underline underline-offset-4">Pengaturan → koreksi tanggal Hijriah</Link>.
        </p>
      </Section>

      {!loc && (
        <Section className="pt-5">
          <div className="panel p-5 space-y-3">
            <p className="font-medium">Atur lokasi untuk jadwal imsakiyah.</p>
            <LocationPicker />
          </div>
        </Section>
      )}

      <Section className="pt-6">
        <h2 className="font-semibold mb-3">Kalender & jadwal imsakiyah</h2>
        <div className="panel overflow-hidden">
          <div className="max-h-[26rem] overflow-y-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Jadwal imsakiyah Ramadan {year} H{loc ? `, ${loc.label}` : ""}</caption>
              <thead className="sticky top-0 bg-card border-b border-line text-ink-2">
                <tr>
                  <th scope="col" className="text-left font-medium px-4 py-2.5">Hari</th>
                  <th scope="col" className="text-left font-medium px-2 py-2.5">Tanggal</th>
                  {loc && (
                    <>
                      <th scope="col" className="text-right font-medium px-2 py-2.5">Imsak</th>
                      <th scope="col" className="text-right font-medium px-2 py-2.5">Subuh</th>
                      <th scope="col" className="text-right font-medium px-4 py-2.5">Magrib</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {days.map((d, i) => {
                  const s = schedules[i];
                  const isToday = i === todayIndex;
                  const isSel = i === selected;
                  const rec = data.ramadan[keyOf(d)];
                  return (
                    <tr key={i} className={`border-b border-line last:border-0 ${isToday ? "bg-emerald/10" : ""}`}>
                      <td className="px-4 py-2">
                        <button
                          className={`inline-flex items-center gap-2 min-h-9 font-semibold tnum rounded-lg px-2 -mx-2 ${isSel ? "bg-emerald text-on-dark" : "hover:bg-paper-2"}`}
                          aria-pressed={isSel}
                          onClick={() => setPicked(i)}
                          aria-label={`Pilih hari ke-${i + 1} Ramadan`}
                        >
                          {i + 1}
                          {rec?.puasa && <span className="size-1.5 rounded-full bg-brass" aria-label="puasa tercatat" />}
                        </button>
                      </td>
                      <td className="px-2 py-2 text-ink-2">
                        {WEEKDAY_FMT.format(d)}, {DATE_FMT.format(d)}
                      </td>
                      {s && (
                        <>
                          <td className="px-2 py-2 text-right tnum">{formatTime(s.imsak, opts!.tz)}</td>
                          <td className="px-2 py-2 text-right tnum">{formatTime(s.fajr, opts!.tz)}</td>
                          <td className="px-4 py-2 text-right tnum font-semibold">{formatTime(s.maghrib, opts!.tz)}</td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        {loc && <p className="text-xs text-ink-2 mt-2">Imsak = 10 menit sebelum Subuh. Lokasi: {loc.label}. Metode mengikuti Pengaturan.</p>}
      </Section>

      <Premium feature="ramadan">
        <RamadanJournal days={days} selected={selected} today={todayIndex} nowMs={now.getTime()} />
      </Premium>
    </div>
  );
}

function Countdown({ label, ms, at }: { label: string; ms: number; at: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-on-dark-2 text-sm">{label}</p>
        <p className="text-[2.75rem] leading-none font-semibold tnum tracking-tight mt-1">{formatCountdown(Math.max(0, ms))}</p>
      </div>
      <p className="text-2xl font-semibold tnum text-brass">{at}</p>
    </div>
  );
}

function RamadanJournal({ days, selected, today, nowMs }: { days: Date[]; selected: number; today: number; nowMs: number }) {
  const data = useData();
  const d = days[selected];
  const key = keyOf(d);
  const rec: RamadanDay = data.ramadan[key] ?? {};
  const future = today >= 0 ? selected > today : selected > 0 && d.getTime() > nowMs;
  const set = (fn: (r: RamadanDay) => void) =>
    update((draft) => {
      const r = { ...draft.ramadan[key] };
      fn(r);
      draft.ramadan[key] = r;
    });

  const keys = days.map(keyOf);
  const recs = keys.map((k) => data.ramadan[k] ?? {});
  const fromQuran = keys.reduce((a, k) => a + (data.quran.readLog[k] ?? 0), 0);
  const tilawah = recs.reduce((a, r) => a + (r.tilawahAyah ?? 0), 0) + fromQuran;
  const sedekah = recs.reduce((a, r) => a + (r.sedekah ?? 0), 0);
  const puasa = recs.filter((r) => r.puasa).length;
  const tarawih = recs.filter((r) => r.tarawih).length;
  const { khatam, sedekah: sedekahTarget } = data.ramadanTargets;
  const tilawahTarget = Math.max(1, khatam) * TOTAL_AYAH;
  const perDay = Math.ceil(tilawahTarget / days.length);

  return (
    <>
      <Section className="pt-8">
        <h2 className="font-semibold mb-3">Catatan hari ke-{selected + 1}</h2>
        <div className="panel p-5 space-y-4">
          {future && <p className="text-sm text-ink-2">Hari ini belum tiba. Catatan bisa diisi saat harinya.</p>}
          <fieldset disabled={future} className="space-y-1 disabled:opacity-50">
            <legend className="sr-only">Checklist</legend>
            <label className="flex items-center justify-between min-h-12 cursor-pointer">
              <span className="font-medium">Puasa</span>
              <input type="checkbox" className="size-6 accent-[var(--emerald)]" checked={Boolean(rec.puasa)} onChange={(e) => set((r) => void (r.puasa = e.target.checked))} />
            </label>
            <label className="flex items-center justify-between min-h-12 cursor-pointer">
              <span className="font-medium">Tarawih</span>
              <input type="checkbox" className="size-6 accent-[var(--emerald)]" checked={Boolean(rec.tarawih)} onChange={(e) => set((r) => void (r.tarawih = e.target.checked))} />
            </label>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <label>
                <span className="label">Tilawah manual (ayat) · target {perDay}/hari</span>
                <input type="number" inputMode="numeric" min={0} max={TOTAL_AYAH} className="field" value={rec.tilawahAyah ?? 0} onChange={(e) => set((r) => void (r.tilawahAyah = Math.max(0, Math.min(TOTAL_AYAH, Math.floor(Number(e.target.value) || 0)))))} />
                <span className="text-xs text-ink-2">+ {data.quran.readLog[key] ?? 0} ayat dari pembaca Al-Qur&apos;an</span>
              </label>
              <label>
                <span className="label">Sedekah hari ini (Rp)</span>
                <input type="number" inputMode="numeric" min={0} className="field" value={rec.sedekah ?? 0} onChange={(e) => set((r) => void (r.sedekah = Math.max(0, Math.min(1e12, Math.floor(Number(e.target.value) || 0)))))} />
              </label>
            </div>
            <label className="block pt-2">
              <span className="label">Catatan amalan</span>
              <textarea className="field py-3 min-h-24" maxLength={2000} value={rec.catatan ?? ""} onChange={(e) => set((r) => void (r.catatan = e.target.value))} placeholder="Kajian yang diikuti, doa yang dipanjatkan, hal yang ingin diperbaiki…" />
            </label>
          </fieldset>
        </div>
      </Section>

      <Section className="pt-8">
        <h2 className="font-semibold mb-3">Rekap & target Ramadan</h2>
        <div className="panel p-5 space-y-5">
          <Recap label="Puasa" value={`${puasa} / ${days.length} hari`} ratio={puasa / days.length} />
          <Recap label="Tarawih" value={`${tarawih} / ${days.length} malam`} ratio={tarawih / days.length} />
          <Recap label={`Tilawah · target ${khatam || 1}× khatam`} value={`${tilawah} / ${tilawahTarget} ayat`} ratio={tilawah / tilawahTarget} />
          <Recap label="Sedekah" value={sedekahTarget ? `${RP.format(sedekah)} / ${RP.format(sedekahTarget)}` : RP.format(sedekah)} ratio={sedekahTarget ? sedekah / sedekahTarget : 0} />
          <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-line">
            <label className="pt-4">
              <span className="label">Target khatam</span>
              <select className="field" value={khatam} onChange={(e) => update((x) => void (x.ramadanTargets.khatam = Number(e.target.value)))}>
                {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}× khatam</option>)}
              </select>
            </label>
            <label className="pt-4">
              <span className="label">Target sedekah (Rp)</span>
              <input type="number" inputMode="numeric" min={0} className="field" value={sedekahTarget} onChange={(e) => update((x) => void (x.ramadanTargets.sedekah = Math.max(0, Math.min(1e12, Math.floor(Number(e.target.value) || 0)))))} />
            </label>
          </div>
        </div>
      </Section>
    </>
  );
}

function Recap({ label, value, ratio }: { label: string; value: string; ratio: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-medium">{label}</span>
        <span className="text-sm text-ink-2 tnum text-right">{value}</span>
      </div>
      <ProgressBar value={ratio} label={label} />
    </div>
  );
}
