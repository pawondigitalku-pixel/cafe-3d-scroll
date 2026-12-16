import "server-only";
import webpush from "web-push";
import { METHODS, type MethodId } from "../prayer.ts";
import { isValidTimeZone, type ReminderPrefs } from "../push-schedule.ts";

export function pushConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY && process.env.VAPID_SUBJECT);
}

let ready = false;
export function webPush() {
  if (!ready) {
    webpush.setVapidDetails(process.env.VAPID_SUBJECT!, process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
    ready = true;
  }
  return webpush;
}

const num = (v: unknown, min: number, max: number) => (typeof v === "number" && Number.isFinite(v) && v >= min && v <= max ? v : null);

/** Validasi ketat masukan dari browser. Mengembalikan null bila ada yang tidak sah. */
export function parseSubscribeBody(body: unknown): { endpoint: string; p256dh: string; auth: string; prefs: ReminderPrefs } | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const sub = b.subscription as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } } | undefined;
  const p = b.prefs as Record<string, unknown> | undefined;
  if (!sub || !p) return null;
  const { endpoint } = sub;
  const p256dh = sub.keys?.p256dh;
  const auth = sub.keys?.auth;
  if (typeof endpoint !== "string" || endpoint.length > 1000 || !endpoint.startsWith("https://")) return null;
  if (typeof p256dh !== "string" || p256dh.length > 200 || typeof auth !== "string" || auth.length > 100) return null;

  const lat = num(p.lat, -90, 90);
  const lng = num(p.lng, -180, 180);
  const beforeMin = num(p.beforeMin, 0, 60);
  const method = typeof p.method === "string" && p.method in METHODS ? (p.method as MethodId) : null;
  const madhab = p.madhab === "hanafi" ? "hanafi" : p.madhab === "shafi" ? "shafi" : null;
  const tz = typeof p.tz === "string" && p.tz.length <= 64 && isValidTimeZone(p.tz) ? p.tz : null;
  if (lat === null || lng === null || beforeMin === null || !method || !madhab || !tz) return null;

  const adjust: Record<string, number> = {};
  const a = (p.adjust ?? {}) as Record<string, unknown>;
  for (const k of ["fajr", "dhuhr", "asr", "maghrib", "isha"]) {
    const v = num(a[k], -30, 30);
    if (v !== null) adjust[k] = Math.round(v);
  }
  const label = typeof p.label === "string" ? p.label.slice(0, 60) : "";
  return { endpoint, p256dh, auth, prefs: { lat, lng, method, madhab, adjust, tz, beforeMin: Math.round(beforeMin), label } };
}
