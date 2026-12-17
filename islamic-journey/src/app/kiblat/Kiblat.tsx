"use client";

import { useEffect, useRef, useState } from "react";
import { PageHeader, Section } from "@/components/ui";
import { LocationPicker } from "@/components/LocationPicker";
import { useData, useHydrated } from "@/lib/store";
import { distanceToKaaba, qiblaBearing } from "@/lib/prayer";

type OrientationEventIOS = DeviceOrientationEvent & { webkitCompassHeading?: number; webkitCompassAccuracy?: number };
type PermissionAPI = { requestPermission?: () => Promise<"granted" | "denied"> };

export function Kiblat() {
  const { settings } = useData();
  const hydrated = useHydrated();
  const loc = settings.location;
  const [heading, setHeading] = useState<number | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "active" | "denied" | "unsupported">("idle");
  const smooth = useRef<number | null>(null);

  const bearing = loc ? qiblaBearing(loc.lat, loc.lng) : 0;

  useEffect(() => {
    if (state !== "active") return;
    const onOrient = (e: Event) => {
      const ev = e as OrientationEventIOS;
      let h: number | null = null;
      if (typeof ev.webkitCompassHeading === "number") {
        h = ev.webkitCompassHeading;
        setAccuracy(ev.webkitCompassAccuracy ?? null);
      } else if (ev.absolute && ev.alpha !== null) {
        h = (360 - ev.alpha) % 360;
      }
      if (h === null) return;
      // Penghalusan sudut agar jarum tidak bergetar.
      const prev = smooth.current ?? h;
      const diff = ((h - prev + 540) % 360) - 180;
      smooth.current = (prev + diff * 0.25 + 360) % 360;
      setHeading(smooth.current);
    };
    const evt = "ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation";
    window.addEventListener(evt, onOrient);
    return () => window.removeEventListener(evt, onOrient);
  }, [state]);

  const start = async () => {
    if (typeof DeviceOrientationEvent === "undefined") return setState("unsupported");
    const req = (DeviceOrientationEvent as unknown as PermissionAPI).requestPermission;
    if (req) {
      try {
        if ((await req()) !== "granted") return setState("denied");
      } catch {
        return setState("denied");
      }
    }
    setState("active");
    setTimeout(() => {
      if (smooth.current === null) setState((s) => (s === "active" ? "unsupported" : s));
    }, 3000);
  };

  if (hydrated && !loc) {
    return (
      <div>
        <PageHeader title="Arah kiblat" lead="Arah kiblat dihitung dari lokasi Anda." />
        <Section>
          <div className="panel p-5">
            <LocationPicker />
          </div>
        </Section>
      </div>
    );
  }

  const rel = heading === null ? bearing : (bearing - heading + 360) % 360;
  const aligned = heading !== null && (rel < 4 || rel > 356);

  return (
    <div>
      <PageHeader title="Arah kiblat" />
      <Section className="space-y-5">
        <div className={`rounded-3xl p-6 text-on-dark transition-colors ${aligned ? "bg-emerald" : "bg-emerald-deep"}`}>
          <div className="relative mx-auto aspect-square max-w-[320px]">
            <svg viewBox="0 0 200 200" className="w-full h-full" role="img" aria-label={`Kiblat ${Math.round(bearing)} derajat dari utara`}>
              <g style={{ transform: `rotate(${heading === null ? 0 : -heading}deg)`, transformOrigin: "100px 100px" }}>
                <circle cx="100" cy="100" r="92" fill="none" stroke="#A9BDB0" strokeOpacity="0.35" />
                {Array.from({ length: 72 }, (_, i) => (
                  <line key={i} x1="100" y1="10" x2="100" y2={i % 18 === 0 ? 22 : i % 2 === 0 ? 17 : 14} stroke="#A9BDB0" strokeOpacity={i % 18 === 0 ? 0.9 : 0.4} transform={`rotate(${i * 5} 100 100)`} />
                ))}
                {(["U", "T", "S", "B"] as const).map((c, i) => (
                  <text key={c} x="100" y="38" textAnchor="middle" fontSize="12" fontWeight="600" fill={c === "U" ? "#E8CD8A" : "#E9EFE6"} transform={`rotate(${i * 90} 100 100)`}>
                    {c}
                  </text>
                ))}
                <g transform={`rotate(${bearing} 100 100)`}>
                  <line x1="100" y1="100" x2="100" y2="30" stroke="#C2A15A" strokeWidth="3" strokeLinecap="round" />
                  <rect x="91" y="16" width="18" height="18" rx="2" fill="#14201A" stroke="#C2A15A" strokeWidth="1.5" />
                  <line x1="91" y1="21" x2="109" y2="21" stroke="#C2A15A" strokeWidth="1.5" />
                </g>
              </g>
              <path d="M100 4 l5 9 h-10z" fill="#E9EFE6" />
              <circle cx="100" cy="100" r="4" fill="#E9EFE6" />
            </svg>
          </div>
          <p className="text-center mt-4 text-lg font-semibold" aria-live="polite">
            {heading === null ? `${Math.round(bearing)}° dari utara` : aligned ? "Anda menghadap kiblat" : `Putar ${rel > 180 ? "ke kiri" : "ke kanan"} ${Math.round(rel > 180 ? 360 - rel : rel)}°`}
          </p>
          <p className="text-center text-sm text-on-dark-2">
            {loc?.label} · {Math.round(distanceToKaaba(loc?.lat ?? 0, loc?.lng ?? 0)).toLocaleString("id-ID")} km ke Ka&apos;bah
          </p>
        </div>

        {state !== "active" && (
          <div className="panel p-5 space-y-3">
            {state === "idle" && (
              <>
                <p>Aktifkan kompas untuk memutar jarum mengikuti arah ponsel.</p>
                <button className="btn-primary inline-flex" onClick={start}>
                  Aktifkan kompas
                </button>
              </>
            )}
            {state === "denied" && <p>Izin sensor gerak ditolak. Izinkan lewat pengaturan browser, lalu muat ulang halaman.</p>}
            {state === "unsupported" && (
              <p>
                Perangkat ini tidak mengirim data kompas ke browser. Gunakan angka derajat di atas dengan kompas fisik atau aplikasi kompas bawaan: hadapkan tubuh ke {Math.round(bearing)}° dari utara.
              </p>
            )}
          </div>
        )}

        {accuracy !== null && accuracy > 25 && (
          <p role="status" className="panel p-4 text-sm">
            Akurasi kompas rendah (±{Math.round(accuracy)}°). Lakukan kalibrasi di bawah.
          </p>
        )}

        <div className="panel p-5 space-y-3">
          <h2 className="font-semibold">Agar arah lebih tepat</h2>
          <ol className="list-decimal pl-5 space-y-2 text-ink-2">
            <li>Letakkan ponsel mendatar di telapak tangan, layar menghadap ke atas.</li>
            <li>Kalibrasi: gerakkan ponsel membentuk angka 8 beberapa kali.</li>
            <li>Jauhkan dari benda logam, magnet, speaker, dan perangkat elektronik.</li>
            <li>Bila ragu, cocokkan dengan arah kiblat masjid terdekat.</li>
          </ol>
          <p className="text-sm text-ink-2">Sudut dihitung dengan rumus lingkaran besar dari koordinat lokasi Anda. Sensor kompas ponsel bisa meleset beberapa derajat.</p>
        </div>
      </Section>
    </div>
  );
}
