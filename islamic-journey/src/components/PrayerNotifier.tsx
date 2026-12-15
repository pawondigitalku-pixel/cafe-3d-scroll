"use client";

import { useEffect } from "react";
import { useData } from "@/lib/store";
import { nextPrayer, PRAYER_LABEL, formatTime } from "@/lib/prayer";

/**
 * Pengingat salat selama aplikasi terbuka (atau berjalan di latar belakang dan belum dihentikan browser).
 * Browser dan sistem operasi bisa menunda atau menghentikan timer; pengingat tidak dijamin muncul di semua perangkat.
 */
export function PrayerNotifier() {
  const { settings } = useData();
  const { notify, location, method, madhab, adjust, notifyBeforeMin } = settings;

  useEffect(() => {
    if (!notify || !location || typeof Notification === "undefined" || Notification.permission !== "granted") return;
    let timer: ReturnType<typeof setTimeout>;
    const opts = { lat: location.lat, lng: location.lng, method, madhab, adjust };

    const schedule = () => {
      const now = new Date();
      const next = nextPrayer(now, opts);
      const fireAt = next.at.getTime() - notifyBeforeMin * 60_000;
      const delay = Math.max(1000, fireAt - now.getTime());
      timer = setTimeout(async () => {
        const title = notifyBeforeMin ? `${notifyBeforeMin} menit lagi ${PRAYER_LABEL[next.key]}` : `Waktu ${PRAYER_LABEL[next.key]}`;
        const body = `${PRAYER_LABEL[next.key]} pukul ${formatTime(next.at)} · ${location.label}`;
        const reg = await navigator.serviceWorker?.getRegistration();
        if (reg) reg.showNotification(title, { body, icon: "/icons/icon-192.png", badge: "/icons/icon-192.png", tag: "salat" });
        else new Notification(title, { body, icon: "/icons/icon-192.png" });
        setTimeout(schedule, 61_000);
      }, Math.min(delay, 2 ** 31 - 1));
    };
    schedule();
    return () => clearTimeout(timer);
  }, [notify, location, method, madhab, adjust, notifyBeforeMin]);

  return null;
}
