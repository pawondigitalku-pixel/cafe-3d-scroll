"use client";

import type { AppData } from "./store";
import { locationTimeZone } from "./location";

const FLAG = "ij:push"; // per perangkat, tidak ikut sinkronisasi
export const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

export function pushSupported(): boolean {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

export function pushFlag(): boolean {
  try {
    return localStorage.getItem(FLAG) === "1";
  } catch {
    return false;
  }
}

function setFlag(on: boolean) {
  if (on) localStorage.setItem(FLAG, "1");
  else localStorage.removeItem(FLAG);
  window.dispatchEvent(new Event("ij:push"));
}

function keyBytes(base64url: string): Uint8Array<ArrayBuffer> {
  const pad = "=".repeat((4 - (base64url.length % 4)) % 4);
  const raw = atob((base64url + pad).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

export function prefsFrom(s: AppData["settings"]) {
  if (!s.location) return null;
  return {
    lat: s.location.lat,
    lng: s.location.lng,
    label: s.location.label,
    method: s.method,
    madhab: s.madhab,
    adjust: s.adjust,
    beforeMin: s.notifyBeforeMin,
    // Zona lokasi, bukan zona perangkat: pengingat mengikuti jadwal di lokasi yang dipilih.
    tz: locationTimeZone(s.location),
  };
}

async function api(method: "PUT" | "DELETE", token: string, body: unknown) {
  const res = await fetch("/api/push", {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error ?? `Gagal (${res.status})`);
}

/** Meminta izin, berlangganan push, dan mendaftarkan preferensi jadwal ke server. */
export async function enablePush(token: string, settings: AppData["settings"]): Promise<void> {
  const prefs = prefsFrom(settings);
  if (!prefs) throw new Error("Atur lokasi terlebih dahulu.");
  const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
  if (perm !== "granted") throw new Error("Izin notifikasi ditolak. Aktifkan lewat pengaturan situs di browser.");
  const reg = await navigator.serviceWorker.ready;
  const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID_PUBLIC_KEY) }));
  await api("PUT", token, { subscription: sub.toJSON(), prefs });
  setFlag(true);
}

/** Memperbarui preferensi jadwal (lokasi, metode, dll.) untuk langganan yang sudah ada. */
export async function refreshPush(token: string, settings: AppData["settings"]): Promise<void> {
  const prefs = prefsFrom(settings);
  const reg = await navigator.serviceWorker.getRegistration();
  const sub = await reg?.pushManager.getSubscription();
  if (!prefs || !sub) return;
  await api("PUT", token, { subscription: sub.toJSON(), prefs });
}

export async function disablePush(token: string | undefined): Promise<void> {
  const reg = await navigator.serviceWorker.getRegistration();
  const sub = await reg?.pushManager.getSubscription();
  if (sub) {
    if (token) await api("DELETE", token, { endpoint: sub.endpoint }).catch(() => {});
    await sub.unsubscribe().catch(() => {});
  }
  setFlag(false);
}
