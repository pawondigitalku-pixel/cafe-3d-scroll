import { NextResponse } from "next/server";
import { adminClient, backendConfigured, userFromRequest } from "@/lib/server/supabase";
import { isPremium } from "@/lib/server/entitlement";
import { hashCode, normalizeCode } from "@/lib/server/license";

export const dynamic = "force-dynamic";
const MAX_ATTEMPTS_PER_HOUR = 10;

export async function POST(req: Request) {
  if (!backendConfigured()) {
    return NextResponse.json({ error: "Server lisensi belum dikonfigurasi." }, { status: 503 });
  }
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const input = typeof body?.code === "string" ? body.code.slice(0, 64) : "";
  const db = adminClient();

  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await db
    .from("activation_attempts")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("at", since);
  if ((count ?? 0) >= MAX_ATTEMPTS_PER_HOUR) {
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba lagi dalam satu jam." }, { status: 429 });
  }

  const code = normalizeCode(input);
  await db.from("activation_attempts").insert({ user_id: user.id, ok: false });
  if (!code) return NextResponse.json({ error: "Format kode tidak dikenali. Contoh: IJ-ABCD-EFGH-JKMN." }, { status: 400 });

  if (await isPremium(user.id)) return NextResponse.json({ premium: true, already: true });

  const { data: lic } = await db
    .from("licenses")
    .update({ status: "activated", user_id: user.id, activated_at: new Date().toISOString() })
    .eq("code_hash", hashCode(code))
    .eq("status", "available")
    .select("id")
    .maybeSingle();

  if (!lic) {
    return NextResponse.json(
      { error: "Kode tidak ditemukan atau sudah dipakai akun lain. Periksa kembali, atau hubungi bantuan pembelian." },
      { status: 404 },
    );
  }
  await db.from("entitlements").upsert({ user_id: user.id, license_id: lic.id, plan: "lifetime" });
  await db.from("activation_attempts").insert({ user_id: user.id, ok: true });
  return NextResponse.json({ premium: true });
}
