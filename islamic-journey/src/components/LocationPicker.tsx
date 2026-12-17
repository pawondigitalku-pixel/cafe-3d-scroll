"use client";

import { useState } from "react";
import { CITIES } from "@/lib/cities";
import { cityLocation, gpsLocation } from "@/lib/location";
import { update, useData } from "@/lib/store";
import { Icon } from "./Icon";

export function LocationPicker({ onDone, tone = "light" }: { onDone?: () => void; tone?: "light" | "dark" }) {
  const { settings } = useData();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const useGps = () => {
    if (!("geolocation" in navigator)) {
      setError("Perangkat ini tidak menyediakan lokasi. Pilih kota dari daftar.");
      return;
    }
    setBusy(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        update((d) => {
          d.settings.location = gpsLocation(latitude, longitude);
        });
        setBusy(false);
        onDone?.();
      },
      (err) => {
        setBusy(false);
        setError(
          err.code === err.PERMISSION_DENIED
            ? "Izin lokasi ditolak. Izinkan di pengaturan browser, atau pilih kota dari daftar."
            : "Lokasi belum didapat. Pastikan GPS aktif, atau pilih kota dari daftar.",
        );
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60_000 },
    );
  };

  const dark = tone === "dark";
  return (
    <div className="space-y-3">
      <button type="button" onClick={useGps} disabled={busy} className={dark ? "btn-primary !bg-brass !text-emerald-deep hover:!bg-brass/90 inline-flex" : "btn-primary inline-flex"}>
        <Icon name="pin" size={18} />
        {busy ? "Mencari lokasi…" : "Gunakan lokasi saya"}
      </button>
      <div>
        <label htmlFor="kota" className={dark ? "block text-sm mb-1.5 text-on-dark-2" : "label"}>
          Atau pilih kota
        </label>
        <select
          id="kota"
          className="field"
          value={CITIES.find((c) => c.label === settings.location?.label)?.label ?? ""}
          onChange={(e) => {
            const loc = cityLocation(e.target.value);
            if (!loc) return;
            update((d) => {
              d.settings.location = loc;
            });
            onDone?.();
          }}
        >
          <option value="" disabled>
            Pilih kota…
          </option>
          {CITIES.map((c) => (
            <option key={c.label}>{c.label}</option>
          ))}
        </select>
      </div>
      {error && (
        <p role="alert" className={dark ? "text-sm text-brass" : "text-sm text-danger"}>
          {error}
        </p>
      )}
    </div>
  );
}
