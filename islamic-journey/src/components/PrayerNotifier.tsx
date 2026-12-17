"use client";

import { useEffect } from "react";
import { useData } from "@/lib/store";
import { PRAYER_LABEL, formatTime } from "@/lib/prayer";
import { prayerOptions } from "@/lib/location";
import { nextLocalReminder } from "@/lib/push-schedule";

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
    const opts = prayerOptions({ location, method, madhab, adjust })!;
    // Waktu salat terakhir yang sudah diingatkan; mencegah pengingat berulang untuk salat yang sama.
    let lastPrayerAt: number | null = null;

    const schedule = () => {
      const now = new Date();
      const next = nextLocalReminder(opts, now, notifyBeforeMin, lastPrayerAt);
      const delay = Math.max(1000, next.fireAt.getTime() - now.getTime());
      // Timer panjang bisa tertunda (perangkat tidur); periksa ulang paling lambat tiap 30 menit.
      if (delay > 30 * 60_000) {
        timer = setTimeout(schedule, 30 * 60_000);
        return;
      }
      timer = setTimeout(async () => {
        lastPrayerAt = next.prayerAt.getTime();
        const title = notifyBeforeMin ? `${notifyBeforeMin} menit lagi ${PRAYER_LABEL[next.key]}` : `Waktu ${PRAYER_LABEL[next.key]}`;
        const body = `${PRAYER_LABEL[next.key]} pukul ${formatTime(next.prayerAt, opts.tz)} · ${location.label}`;
        const reg = await navigator.serviceWorker?.getRegistration();
        if (reg) reg.showNotification(title, { body, icon: "/icons/icon-192.png", badge: "/icons/icon-192.png", tag: "salat" });
        else new Notification(title, { body, icon: "/icons/icon-192.png" });
        schedule();
      }, delay);
    };
    schedule();
    return () => clearTimeout(timer);
  }, [notify, location, method, madhab, adjust, notifyBeforeMin]);

  return null;
}
