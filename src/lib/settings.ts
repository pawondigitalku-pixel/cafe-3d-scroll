import fs from "node:fs/promises";
import path from "node:path";
import { contactDefaults } from "@/data/content";
import type { ContactSettings } from "./contact";

/**
 * Pengaturan kontak disimpan di .data/settings.json (tidak ikut git).
 * Catatan hosting: ini butuh server Node yang filesystem-nya bisa ditulis
 * (npm run dev / npm start / VPS). Untuk hosting serverless seperti Vercel,
 * ganti dua fungsi di bawah dengan database (mis. Supabase atau Vercel KV).
 */
const FILE = path.join(process.cwd(), ".data", "settings.json");

export async function getContactSettings(): Promise<ContactSettings> {
  try {
    const saved = JSON.parse(await fs.readFile(FILE, "utf8")) as Partial<ContactSettings>;
    return { ...contactDefaults, ...saved };
  } catch {
    return { ...contactDefaults };
  }
}

export async function saveContactSettings(s: ContactSettings): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(s, null, 2), "utf8");
  await fs.rename(tmp, FILE); // tulis atomik
}
