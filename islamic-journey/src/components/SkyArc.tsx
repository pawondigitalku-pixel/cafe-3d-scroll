"use client";

import { formatTime, PRAYER_LABEL, type DaySchedule, type PrayerKey } from "@/lib/prayer";

/**
 * Langit hari ini: busur dari terbit ke magrib dengan posisi matahari saat ini,
 * dan kelima waktu salat ditandai di sepanjang busur atau tepat di bawah cakrawala.
 */
const W = 340;
const H = 150;
const CX = W / 2;
const BASE = 122; // garis cakrawala
const R = 132;
const RY = 100;

function onArc(t: number) {
  const a = Math.PI * (1 - t);
  return { x: CX + R * Math.cos(a), y: BASE - RY * Math.sin(a) };
}

export function SkyArc({ s, now, next, tz }: { s: DaySchedule; now: Date; next: PrayerKey; tz: string }) {
  const day = s.maghrib.getTime() - s.sunrise.getTime();
  const frac = (d: Date) => (d.getTime() - s.sunrise.getTime()) / day;
  const t = frac(now);
  const isDay = t >= 0 && t <= 1;
  const sun = onArc(Math.min(1, Math.max(0, t)));

  const marks: { key: PrayerKey; x: number; y: number; below?: boolean }[] = [
    { key: "fajr", x: CX - R + 8, y: BASE + 16, below: true },
    { key: "dhuhr", ...onArc(frac(s.dhuhr)) },
    { key: "asr", ...onArc(frac(s.asr)) },
    { key: "maghrib", ...onArc(1) },
    { key: "isha", x: CX + R - 8, y: BASE + 16, below: true },
  ];

  const path = `M ${CX - R} ${BASE} A ${R} ${RY} 0 0 1 ${CX + R} ${BASE}`;
  const elapsed = isDay ? `M ${CX - R} ${BASE} A ${R} ${RY} 0 0 1 ${sun.x} ${sun.y}` : "";

  return (
    <svg viewBox={`0 -6 ${W} ${H + 22}`} className="w-full h-auto" role="img" aria-label={`Lintasan matahari hari ini. Berikutnya ${PRAYER_LABEL[next]} pukul ${formatTime(s[next], tz)}.`}>
      <defs>
        <radialGradient id="sunGlow">
          <stop offset="0" stopColor="#E8CD8A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#C2A15A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={path} fill="none" stroke="#6F8F7B" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="2 5" strokeLinecap="round" />
      {isDay && <path d={elapsed} fill="none" stroke="#C2A15A" strokeWidth="2" strokeLinecap="round" />}
      <line x1="8" x2={W - 8} y1={BASE} y2={BASE} stroke="#E9EFE6" strokeOpacity="0.35" strokeWidth="1" />
      {marks.map((m) => {
        const active = m.key === next;
        return (
          <g key={m.key}>
            <circle cx={m.x} cy={m.y} r={active ? 5 : 3.5} fill={active ? "#C2A15A" : "#062319"} stroke={active ? "#C2A15A" : "#A9BDB0"} strokeWidth="1.5" />
            <text x={m.x} y={m.below ? m.y + 18 : m.y - 11} textAnchor="middle" fontSize="10.5" fill={active ? "#E8CD8A" : "#A9BDB0"} fontWeight={active ? 700 : 500}>
              {PRAYER_LABEL[m.key]}
            </text>
          </g>
        );
      })}
      {isDay ? (
        <g>
          <circle cx={sun.x} cy={sun.y} r="22" fill="url(#sunGlow)" />
          <circle cx={sun.x} cy={sun.y} r="7.5" fill="#E8CD8A" />
        </g>
      ) : (
        <g transform={`translate(${CX} ${BASE + 26})`}>
          <path d="M5 -8 A9 9 0 1 0 5 8 A7 7 0 1 1 5 -8 Z" fill="#E8CD8A" opacity="0.9" />
        </g>
      )}
    </svg>
  );
}
