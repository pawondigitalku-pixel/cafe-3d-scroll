"use client";

import { useMemo, useState } from "react";
import { PageHeader, Section, useNow, Toggle } from "@/components/ui";
import { LocationPicker } from "@/components/LocationPicker";
import { update, useData, useHydrated } from "@/lib/store";
import { METHODS, PRAYER_LABEL, formatCountdown, formatTime, nextPrayer, scheduleOn, type MethodId, type PrayerKey } from "@/lib/prayer";
import { prayerOptions } from "@/lib/location";
import { addDays, calendarNoon, localDate, parseLocalDate, type LocalDate } from "@/lib/zoned";
import { ZoneNote } from "@/components/ZoneNote";
import { HIJRI_MONTHS, dateKey, formatHijri, toHijri } from "@/lib/hijri";
import { Icon } from "@/components/Icon";

const ROWS: PrayerKey[] = ["imsak", "fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];

export function Jadwal() {
  const data = useData();
  const hydrated = useHydrated();
  const now = useNow(1000);
  const s = data.settings;
  const [view, setView] = useState<"hari" | "bulan" | "hijriah">("hari");
  const [editLoc, setEditLoc] = useState(false);
  const [notifMsg, setNotifMsg] = useState("");

  // Tanggal "hari ini" dan semua jam mengikuti zona lokasi, bukan zona perangkat.
  const opts = prayerOptions(s);
  const todayDate = now && opts ? localDate(opts.tz, now) : null;
  const today = todayDate && opts ? scheduleOn(todayDate, opts) : null;
  const next = now && opts ? nextPrayer(now, opts) : null;

  const monthKey = todayDate ? todayDate.slice(0, 7) : "";
  const month = useMemo(() => {
    if (!opts || !monthKey) return [];
    const [y, m] = parseLocalDate(`${monthKey}-01`);
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return Array.from({ length: days }, (_, i) => {
      const date = addDays(`${monthKey}-01`, i);
      return { date, day: i + 1, s: scheduleOn(date, opts) };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monthKey, s.location, s.method, s.madhab, s.adjust]);

  const enableNotif = async (on: boolean) => {
    setNotifMsg("");
    if (!on) return update((d) => void (d.settings.notify = false));
    if (typeof Notification === "undefined") {
      setNotifMsg("Browser ini tidak mendukung notifikasi. Di iPhone, pasang aplikasi ke layar utama terlebih dahulu (iOS 16.4 ke atas).");
      return;
    }
    const p = await Notification.requestPermission();
    if (p !== "granted") {
      setNotifMsg("Izin notifikasi ditolak. Aktifkan lewat pengaturan situs di browser.");
      return;
    }
    update((d) => void (d.settings.notify = true));
  };

  if (hydrated && !s.location) {
    return (
      <div>
        <PageHeader title="Jadwal salat" lead="Pilih lokasi agar waktu salat dihitung untuk tempat Anda." />
        <Section>
          <div className="panel p-5">
            <LocationPicker />
          </div>
        </Section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Jadwal salat" />

      <Section className="space-y-4">
        <div className="rounded-2xl bg-emerald-deep text-on-dark p-5">
          <div className="flex items-start justify-between gap-3">
            <button className="inline-flex items-center gap-1.5 text-sm text-on-dark-2 hover:text-on-dark min-h-11 -my-2" onClick={() => setEditLoc((v) => !v)} aria-expanded={editLoc}>
              <Icon name="pin" size={16} />
              {s.location?.label} <span className="underline underline-offset-4">ubah</span>
            </button>
            <p className="text-sm text-brass">{todayDate ? formatHijri(toHijri(calendarNoon(todayDate), s.hijriOffset)) : ""}</p>
          </div>
          {editLoc && (
            <div className="mt-4">
              <LocationPicker tone="dark" onDone={() => setEditLoc(false)} />
            </div>
          )}
          {next && now && (
            <div className="mt-4">
              <p className="text-on-dark-2 text-sm">
                {PRAYER_LABEL[next.key]} pukul {formatTime(next.at, opts!.tz)}
                <ZoneNote tz={opts!.tz} now={now} className="ml-2 text-brass" />
              </p>
              <p className="text-4xl font-semibold tnum mt-1">{formatCountdown(next.at.getTime() - now.getTime())}</p>
            </div>
          )}
        </div>

        <div role="tablist" className="flex gap-2">
          {(["hari", "bulan", "hijriah"] as const).map((v) => (
            <button key={v} role="tab" aria-selected={view === v} className="chip" onClick={() => setView(v)}>
              {v === "hari" ? "Hari ini" : v === "bulan" ? "Bulan ini" : "Kalender Hijriah"}
            </button>
          ))}
        </div>

        {view === "hari" && today && (
          <ul className="panel divide-y divide-line">
            {ROWS.map((k) => {
              const active = next?.key === k && next.date === todayDate;
              const muted = k === "imsak" || k === "sunrise";
              return (
                <li key={k} className={`flex items-center justify-between px-5 min-h-14 ${active ? "bg-emerald/10" : ""}`}>
                  <span className={muted ? "text-ink-2" : "font-medium"}>
                    {PRAYER_LABEL[k]}
                    {active && <span className="ml-2 text-sm text-brass-ink font-semibold">berikutnya</span>}
                    {k === "maghrib" && <span className="ml-2 text-sm text-ink-2">waktu berbuka</span>}
                  </span>
                  <span className={`tnum text-lg ${muted ? "text-ink-2" : "font-semibold"}`}>{formatTime(today[k], opts!.tz)}</span>
                </li>
              );
            })}
          </ul>
        )}

        {view === "bulan" && (
          <div className="panel overflow-x-auto">
            <table className="w-full text-sm tnum">
              <caption className="sr-only">Jadwal salat bulan ini</caption>
              <thead>
                <tr className="text-ink-2 text-left">
                  <th scope="col" className="px-3 py-3 font-medium">Tgl</th>
                  {ROWS.map((k) => (
                    <th key={k} scope="col" className="px-2 py-3 font-medium">
                      {PRAYER_LABEL[k]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {month.map(({ date, day, s: row }) => {
                  const isToday = date === todayDate;
                  return (
                    <tr key={date} className={`border-t border-line ${isToday ? "bg-emerald/10 font-semibold" : ""}`}>
                      <th scope="row" className="px-3 py-2 text-left font-medium">
                        {day}
                      </th>
                      {ROWS.map((k) => (
                        <td key={k} className="px-2 py-2">
                          {formatTime(row[k], opts!.tz)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {view === "hijriah" && todayDate && <HijriCalendar today={todayDate} offset={s.hijriOffset} />}
      </Section>

      <Section className="pt-8 space-y-4">
        <h2 className="text-lg font-semibold">Metode perhitungan</h2>
        <div className="panel p-5 space-y-4">
          <label className="block">
            <span className="label">Metode</span>
            <select className="field" value={s.method} onChange={(e) => update((d) => void (d.settings.method = e.target.value as MethodId))}>
              {(Object.keys(METHODS) as MethodId[]).map((m) => (
                <option key={m} value={m}>
                  {METHODS[m].label}
                </option>
              ))}
            </select>
            <span className="block mt-2 text-sm text-ink-2">{METHODS[s.method].detail}</span>
          </label>
          <fieldset>
            <legend className="label">Waktu Asar</legend>
            <div className="flex gap-2 flex-wrap">
              <button className="chip" aria-pressed={s.madhab === "shafi"} onClick={() => update((d) => void (d.settings.madhab = "shafi"))}>
                Jumhur (Syafi&apos;i, Maliki, Hanbali)
              </button>
              <button className="chip" aria-pressed={s.madhab === "hanafi"} onClick={() => update((d) => void (d.settings.madhab = "hanafi"))}>
                Hanafi
              </button>
            </div>
          </fieldset>
          <details>
            <summary className="cursor-pointer font-medium min-h-11 flex items-center">Koreksi manual (menit)</summary>
            <p className="text-sm text-ink-2 mb-3">Sesuaikan bila jadwal masjid setempat berbeda beberapa menit.</p>
            <div className="grid grid-cols-5 gap-2">
              {(["fajr", "dhuhr", "asr", "maghrib", "isha"] as const).map((k) => (
                <label key={k} className="text-sm">
                  <span className="block text-ink-2 mb-1">{PRAYER_LABEL[k]}</span>
                  <input
                    type="number"
                    min={-30}
                    max={30}
                    className="field !px-2 text-center tnum"
                    value={s.adjust[k]}
                    onChange={(e) => update((d) => void (d.settings.adjust[k] = Math.max(-30, Math.min(30, Number(e.target.value) || 0))))}
                  />
                </label>
              ))}
            </div>
          </details>
          <p className="text-sm text-ink-2">
            Imsak ditampilkan 10 menit sebelum Subuh. Hasil hitungan astronomis bisa berbeda beberapa menit dari jadwal resmi atau masjid setempat; untuk kepastian, bandingkan dengan jadwal Kemenag di wilayah Anda.
          </p>
        </div>

        <h2 className="text-lg font-semibold pt-4">Pengingat</h2>
        <div className="panel px-5 py-2">
          <Toggle checked={s.notify} onChange={enableNotif} label="Notifikasi waktu salat" hint="Muncul selama aplikasi masih berjalan di perangkat." />
          {s.notify && (
            <label className="flex items-center justify-between gap-4 py-3 border-t border-line">
              <span className="font-medium">Ingatkan</span>
              <select className="field !w-auto" value={s.notifyBeforeMin} onChange={(e) => update((d) => void (d.settings.notifyBeforeMin = Number(e.target.value)))}>
                <option value={0}>Tepat waktu</option>
                <option value={5}>5 menit sebelum</option>
                <option value={10}>10 menit sebelum</option>
                <option value={15}>15 menit sebelum</option>
              </select>
            </label>
          )}
          {notifMsg && (
            <p role="alert" className="text-sm text-danger pb-3">
              {notifMsg}
            </p>
          )}
          <p className="text-sm text-ink-2 py-3 border-t border-line">
            Browser dan sistem operasi dapat menunda atau menghentikan pengingat saat aplikasi tidak dibuka, terutama di iPhone dan mode hemat baterai. Jangan jadikan satu-satunya pengingat.
          </p>
        </div>
      </Section>
    </div>
  );
}

function HijriCalendar({ today, offset }: { today: LocalDate; offset: number }) {
  const [shift, setShift] = useState(0);
  const base = calendarNoon(today);
  base.setDate(base.getDate() + shift * 29.5);
  const h = toHijri(base, offset);

  // Kumpulkan hari-hari Masehi yang jatuh pada bulan Hijriah ini.
  const days: { d: Date; day: number }[] = [];
  const probe = new Date(base);
  probe.setDate(probe.getDate() - h.day - 1);
  for (let i = 0; i < 33; i++) {
    const d = new Date(probe);
    d.setDate(probe.getDate() + i);
    const x = toHijri(d, offset);
    if (x.month === h.month && x.year === h.year) days.push({ d, day: x.day });
  }
  const lead = days.length ? days[0].d.getDay() : 0;
  const todayKey = today;

  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between mb-3">
        <button className="grid place-items-center size-11 rounded-full hover:bg-paper-2" aria-label="Bulan sebelumnya" onClick={() => setShift((v) => v - 1)}>
          <Icon name="back" />
        </button>
        <p className="font-semibold">
          {HIJRI_MONTHS[h.month - 1]} {h.year} H
        </p>
        <button className="grid place-items-center size-11 rounded-full hover:bg-paper-2" aria-label="Bulan berikutnya" onClick={() => setShift((v) => v + 1)}>
          <Icon name="chevron" />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-xs text-ink-2 mb-1" aria-hidden="true">
        {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <ol className="grid grid-cols-7 gap-1">
        {Array.from({ length: lead }, (_, i) => (
          <li key={`x${i}`} aria-hidden="true" />
        ))}
        {days.map(({ d, day }) => {
          const today = dateKey(d) === todayKey;
          return (
            <li key={day} className={`rounded-lg py-1.5 text-center ${today ? "bg-emerald text-on-dark" : ""}`} aria-label={`${day} ${HIJRI_MONTHS[h.month - 1]}, ${d.toLocaleDateString("id-ID", { day: "numeric", month: "long" })}`}>
              <span className="block font-semibold tnum">{day}</span>
              <span className={`block text-[10px] tnum ${today ? "text-on-dark-2" : "text-ink-2"}`}>{d.getDate()}/{d.getMonth() + 1}</span>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-ink-2 mt-3">
        Kalender Umm al-Qura. Awal bulan di Indonesia ditetapkan lewat sidang isbat dan bisa berbeda satu hari; atur selisihnya di Pengaturan.
      </p>
    </div>
  );
}
