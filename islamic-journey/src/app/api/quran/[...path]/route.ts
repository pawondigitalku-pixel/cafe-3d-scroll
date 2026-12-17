import { NextResponse } from "next/server";
import { backendConfigured, userFromRequest } from "@/lib/server/supabase";
import { isPremium } from "@/lib/server/entitlement";

/**
 * Proksi baca-saja ke sumber Al-Qur'an. Respons diteruskan tanpa mengubah teks
 * (hanya membuka amplop `data`), lalu di-cache CDN dan service worker.
 */
const BASE = (process.env.QURAN_API_BASE ?? "https://equran.id/api/v2").replace(/\/$/, "");

export async function GET(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const [kind, num] = path;
  const n = Number(num);
  const valid =
    (kind === "surat" && path.length === 1) ||
    ((kind === "surat" || kind === "tafsir") && path.length === 2 && Number.isInteger(n) && n >= 1 && n <= 114);
  if (!valid) return NextResponse.json({ error: "Tidak ditemukan." }, { status: 404 });

  if (kind === "tafsir") {
    const user = backendConfigured() ? await userFromRequest(req) : null;
    if (!user || !(await isPremium(user.id))) {
      return NextResponse.json({ error: "Tafsir tersedia untuk pengguna berlisensi." }, { status: 403 });
    }
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${BASE}/${path.join("/")}`, { next: { revalidate: 60 * 60 * 24 * 7 } });
  } catch {
    return NextResponse.json({ error: "Sumber Al-Qur'an tidak dapat dihubungi." }, { status: 502 });
  }
  if (!upstream.ok) return NextResponse.json({ error: "Sumber Al-Qur'an sedang bermasalah." }, { status: 502 });
  const json = await upstream.json();
  const data = json?.data ?? json;

  return NextResponse.json(data, {
    headers: {
      "Cache-Control":
        kind === "tafsir" ? "private, max-age=86400" : "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
    },
  });
}
