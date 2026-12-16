"use client";

import { getData, normalize, setData, type AppData } from "./store";
import { decideSync } from "./sync-decide";

const META = "ij:sync";

export interface SyncMeta {
  /** updatedAt data lokal saat terakhir berhasil sinkron */
  syncedAt: number;
  at: number;
}

export function syncMeta(): SyncMeta | null {
  try {
    return JSON.parse(localStorage.getItem(META) ?? "null");
  } catch {
    return null;
  }
}

function saveMeta(syncedAt: number) {
  localStorage.setItem(META, JSON.stringify({ syncedAt, at: Date.now() }));
  window.dispatchEvent(new Event("ij:synced"));
}

async function call(token: string, init?: RequestInit) {
  const res = await fetch("/api/sync", {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error ?? `Sinkronisasi gagal (${res.status})`);
  return j;
}

export type SyncResult = "pulled" | "pushed" | "same";

/**
 * Sinkronisasi seluruh dokumen dengan aturan "yang terbaru menang".
 * Bila perangkat ini belum berubah sejak sinkron terakhir dan cloud lebih baru, data cloud dipakai;
 * selain itu data perangkat ini diunggah.
 */
let inFlight: Promise<SyncResult> | null = null;

export function syncNow(token: string): Promise<SyncResult> {
  inFlight ??= runSync(token).finally(() => (inFlight = null));
  return inFlight;
}

async function runSync(token: string): Promise<SyncResult> {
  const local = getData();
  const meta = syncMeta();
  const res: { data: unknown } = await call(token);
  const remote = res.data ? normalize(res.data) : null;

  const action = decideSync(local.updatedAt, remote?.updatedAt ?? null, meta?.syncedAt ?? null);
  if (action === "same") return "same";
  if (action === "pull" && remote) {
    setData(remote, { touch: false });
    saveMeta(remote.updatedAt);
    return "pulled";
  }
  await call(token, { method: "PUT", body: JSON.stringify({ data: local }) });
  saveMeta(local.updatedAt);
  return "pushed";
}

/** Berkas cadangan lokal (JSON) yang bisa dipulihkan di perangkat mana pun. */
export function exportBackup(): Blob {
  return new Blob([JSON.stringify({ app: "islamic-journey", exportedAt: new Date().toISOString(), data: getData() }, null, 2)], {
    type: "application/json",
  });
}

export function parseBackup(text: string): AppData {
  const j = JSON.parse(text);
  const raw = j?.app === "islamic-journey" ? j.data : j;
  if (!raw || typeof raw !== "object" || raw.version !== 1) throw new Error("Berkas bukan cadangan Islamic Journey.");
  return normalize(raw);
}
