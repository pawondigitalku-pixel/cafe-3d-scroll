"use client";

import { useEffect } from "react";
import { useAuth } from "./AuthProvider";
import { useData } from "@/lib/store";
import { syncMeta, syncNow } from "@/lib/sync";

const DEBOUNCE_MS = 15_000;

/**
 * Sinkronisasi otomatis untuk pengguna berlisensi: saat aplikasi dibuka, saat kembali daring,
 * dan 15 detik setelah ada perubahan. Kegagalan diabaikan; tombol "Sinkronkan" di Pengaturan
 * tetap tersedia dan menampilkan pesan galat.
 */
export function SyncAgent() {
  const { session, premium } = useAuth();
  const { updatedAt, settings } = useData();
  const token = session?.access_token;
  const enabled = Boolean(token && premium && settings.autoSync);

  useEffect(() => {
    if (!enabled || !token) return;
    const run = () => {
      if (navigator.onLine) syncNow(token).catch(() => {});
    };
    run();
    const onVisible = () => document.visibilityState === "visible" && run();
    window.addEventListener("online", run);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("online", run);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [enabled, token]);

  useEffect(() => {
    if (!enabled || !token) return;
    const meta = syncMeta();
    if (meta && updatedAt <= meta.syncedAt) return;
    const t = setTimeout(() => navigator.onLine && syncNow(token).catch(() => {}), DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [enabled, token, updatedAt]);

  return null;
}
