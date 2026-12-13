import fs from "node:fs/promises";
import path from "node:path";
import { contactDefaults } from "@/data/content";
import type { ContactSettings } from "./contact";

/**
 * Pengaturan kontak (nomor WA, pesan otomatis, akun IG).
 *
 * - Bila SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, dan SETTINGS_WRITE_KEY diisi (mis. di Vercel),
 *   data disimpan di Supabase lewat dua fungsi database:
 *     get_site_settings()            → boleh dibaca siapa saja (kontak memang tampil di website)
 *     save_site_settings(data, key)  → hanya berhasil dengan SETTINGS_WRITE_KEY (rahasia server)
 * - Tanpa env tersebut (komputer sendiri), data disimpan di .data/settings.json.
 */
const FILE = path.join(process.cwd(), ".data", "settings.json");

const supabase = () => {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const writeKey = process.env.SETTINGS_WRITE_KEY;
  return url && key && writeKey ? { url, key, writeKey } : null;
};

async function rpc(name: string, body: Record<string, unknown>): Promise<unknown> {
  const sb = supabase()!;
  const res = await fetch(`${sb.url}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: sb.key, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase ${name}: ${res.status}`);
  return res.json();
}

export async function getContactSettings(): Promise<ContactSettings> {
  try {
    const saved = supabase()
      ? ((await rpc("get_site_settings", {})) as Partial<ContactSettings> | null)
      : (JSON.parse(await fs.readFile(FILE, "utf8")) as Partial<ContactSettings>);
    return { ...contactDefaults, ...(saved ?? {}) };
  } catch (e) {
    if (supabase()) console.error(e);
    return { ...contactDefaults };
  }
}

export async function saveContactSettings(s: ContactSettings): Promise<void> {
  const sb = supabase();
  if (sb) {
    await rpc("save_site_settings", { p_data: s, p_key: sb.writeKey });
    return;
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(s, null, 2), "utf8");
  await fs.rename(tmp, FILE); // tulis atomik
}
