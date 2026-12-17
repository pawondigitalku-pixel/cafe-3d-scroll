"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useData, useHydrated, emptyDay } from "@/lib/store";
import { FARDH, PRAYER_LABEL, formatCountdown, formatTime, nextPrayer, scheduleOn, type PrayerKey } from "@/lib/prayer";
import { appTimeZone, prayerOptions } from "@/lib/location";
import { calendarNoon, hourIn, localDate } from "@/lib/zoned";
import { ZoneNote } from "@/components/ZoneNote";
import { formatGregorian, formatHijri, toHijri } from "@/lib/hijri";
import { AYAT_PILIHAN } from "@/lib/quran";
import { useNow, Section } from "@/components/ui";
import { SkyArc } from "@/components/SkyArc";
import { LocationPicker } from "@/components/LocationPicker";
import { QuranSnippet } from "@/components/Bacaan";
import { Icon } from "@/components/Icon";

function greeting(h: number) {
  if (h < 4) return "Selamat malam";
  if (h < 11) return "Selamat pagi";
  if (h < 15) return "Selamat siang";
  if (h < 18) return "Selamat sore";
  return "Selamat malam";
}

export function Dashboard() {
  const data = useData();
  const hydrated = useHydrated();
  const now = useNow(1000);
  const { settings } = data;
  const loc = settings.location;

  // Tanggal dan jam mengikuti zona lokasi yang dipilih, bukan zona perangkat.
  const opts = prayerOptions(settings);
  const tz = appTimeZone(settings);
  const dayKey = now ? localDate(tz, now) : "";
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const schedule = useMemo(() => (opts && dayKey ? scheduleOn(dayKey, opts) : null), [dayKey, loc, settings.method, settings.madhab, settings.adjust]);
  const next = opts && now ? nextPrayer(now, opts) : null;
  const hijri = dayKey ? toHijri(calendarNoon(dayKey), settings.hijriOffset) : null;
  const ramadan = hijri?.month === 9;

  const today = (dayKey && data.tracker[dayKey]) || emptyDay();
  const fardhDone = FARDH.filter((k) => today.fardh[k as keyof typeof today.fardh]).length;
  const tilawahToday = (dayKey && data.quran.readLog[dayKey]) || 0;

  const ayat = (() => {
    if (!dayKey) return null;
    const seed = [...dayKey].reduce((a, c) => a + c.charCodeAt(0), 0);
    const [surah, ayah] = AYAT_PILIHAN[seed % AYAT_PILIHAN.length];
    return { surah, from: ayah, to: ayah };
  })();

  const dzikirNow = now && hourIn(tz, now) >= 15 ? { href: "/dzikir/petang", label: "Dzikir petang" } : { href: "/dzikir/pagi", label: "Dzikir pagi" };

  return (
    <div>
      {/* Langit hari ini */}
      <div className="bg-emerald-deep text-on-dark">
        <div className="max-w-3xl mx-auto px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-on-dark-2 text-sm min-h-5">{now ? greeting(hourIn(tz, now)) : ""}</p>
              <p className="text-xl font-semibold tracking-tight">
                Assalamu&apos;alaikum{hydrated && settings.name ? `, ${settings.name}` : ""}
              </p>
            </div>
            <Link href="/pengaturan" className="grid place-items-center size-11 rounded-full bg-white/6 hover:bg-white/10" aria-label="Pengaturan">
              <Icon name="gear" size={20} />
            </Link>
          </div>
          <p className="mt-3 text-sm text-on-dark-2 min-h-5">
            {now && hijri ? (
              <>
                {formatGregorian(calendarNoon(dayKey))}
                <span className="mx-2 text-sage">/</span>
                <span className="text-brass">{formatHijri(hijri)}</span>
              </>
            ) : null}
          </p>

          {hydrated && !loc ? (
            <div className="mt-6 rounded-2xl bg-white/5 p-5 space-y-4">
              <p className="font-medium">Atur lokasi untuk menampilkan jadwal salat dan arah kiblat.</p>
              <LocationPicker tone="dark" />
            </div>
          ) : schedule && next && now ? (
            <>
              <div className="mt-4 -mx-2">
                <SkyArc s={schedule} now={now} next={next.key} tz={opts!.tz} />
              </div>
              <div className="mt-1 flex items-end justify-between gap-4">
                <div>
                  <p className="text-on-dark-2 text-sm">Menuju {PRAYER_LABEL[next.key]}</p>
                  <p className="text-[2.75rem] leading-none font-semibold tnum tracking-tight mt-1" aria-live="off">
                    {formatCountdown(next.at.getTime() - now.getTime())}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold tnum">{formatTime(next.at, opts!.tz)}</p>
                  <Link href="/jadwal" className="text-sm text-on-dark-2 inline-flex items-center gap-1 hover:text-on-dark">
                    <Icon name="pin" size={14} />
                    {loc?.label}
                  </Link>
                  <ZoneNote tz={opts!.tz} now={now} className="block text-xs text-on-dark-2" />
                </div>
              </div>
            </>
          ) : (
            <div className="h-64" />
          )}
        </div>
      </div>

      {/* Jadwal hari ini */}
      {schedule && next && (
        <Section className="pt-5">
          <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2" aria-label="Jadwal salat hari ini">
            {(["imsak", "fajr", "dhuhr", "asr", "maghrib", "isha"] as PrayerKey[]).map((k) => {
              const active = k === next.key && next.date === dayKey;
              return (
                <li key={k} className={`rounded-xl px-3 py-2.5 ${active ? "bg-emerald text-on-dark" : "bg-card border border-line"}`}>
                  <p className={`text-xs ${active ? "text-on-dark-2" : "text-ink-2"}`}>{PRAYER_LABEL[k]}</p>
                  <p className="font-semibold tnum">{formatTime(schedule[k], opts!.tz)}</p>
                </li>
              );
            })}
          </ol>
        </Section>
      )}

      {ramadan && schedule && now && (
        <Section className="pt-4">
          <Link href="/ramadan" className="panel p-5 flex items-center gap-4 hover:bg-paper-2">
            <Icon name="moon" className="text-brass-ink" />
            <div className="flex-1">
              <p className="font-semibold">Ramadan hari ke-{hijri?.day}</p>
              <p className="text-sm text-ink-2">
                {now < schedule.maghrib
                  ? `Berbuka pukul ${formatTime(schedule.maghrib, opts!.tz)}, ${formatCountdown(schedule.maghrib.getTime() - now.getTime())} lagi`
                  : `Imsak besok sekitar pukul ${formatTime(schedule.imsak, opts!.tz)}`}
              </p>
            </div>
            <Icon name="chevron" size={18} />
          </Link>
        </Section>
      )}

      {/* Lanjutkan & akses cepat */}
      <Section className="pt-6">
        <h2 className="sr-only">Akses cepat</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Quick
            href={data.quran.lastRead ? `/quran/${data.quran.lastRead.surah}#ayat-${data.quran.lastRead.ayah}` : "/quran"}
            icon="book"
            label={hydrated && data.quran.lastRead ? "Lanjut membaca" : "Al-Qur'an"}
            sub={hydrated && data.quran.lastRead ? `${data.quran.lastRead.name} : ${data.quran.lastRead.ayah}` : "114 surah"}
            wide
          />
          <Quick href={dzikirNow.href} icon="beads" label={dzikirNow.label} />
          <Quick href="/dzikir/tasbih" icon="beads" label="Tasbih" />
          <Quick href="/kiblat" icon="compass" label="Kiblat" />
          <Quick href="/doa" icon="hands" label="Doa harian" />
          <Quick href="/ramadan" icon="moon" label="Ramadan" />
        </div>
      </Section>

      {/* Ringkasan ibadah */}
      <Section className="pt-6">
        <Link href="/tracker" className="panel p-5 block hover:bg-paper-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Catatan ibadah hari ini</h2>
            <Icon name="chevron" size={18} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <Stat value={hydrated ? `${fardhDone}/5` : "–"} label="Salat wajib" />
            <Stat value={hydrated ? `${tilawahToday}` : "–"} label={`dari ${data.quran.dailyTargetAyah} ayat`} />
            <Stat value={hydrated ? (today.dzikir ? "Sudah" : "Belum") : "–"} label="Dzikir" />
          </div>
        </Link>
      </Section>

      {/* Ayat pilihan */}
      {ayat && (
        <Section className="pt-6">
          <div className="panel p-5 space-y-3">
            <h2 className="font-semibold">Ayat hari ini</h2>
            <QuranSnippet q={ayat} />
          </div>
        </Section>
      )}
    </div>
  );
}

function Quick({ href, icon, label, sub, wide }: { href: string; icon: string; label: string; sub?: string; wide?: boolean }) {
  return (
    <Link href={href} className={`panel p-4 flex flex-col gap-3 min-h-24 hover:bg-paper-2 ${wide ? "col-span-2" : ""}`}>
      <Icon name={icon} className="text-sage" />
      <span>
        <span className="block font-semibold leading-tight">{label}</span>
        {sub && <span className="block text-sm text-ink-2 truncate">{sub}</span>}
      </span>
    </Link>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-2xl font-semibold tnum">{value}</p>
      <p className="text-sm text-ink-2">{label}</p>
    </div>
  );
}
