import { NextResponse } from "next/server";
import { adminClient, backendConfigured, userFromRequest } from "@/lib/server/supabase";
import { isPremium } from "@/lib/server/entitlement";

export const dynamic = "force-dynamic";
const MAX_BYTES = 2_000_000;

async function guard(req: Request) {
  if (!backendConfigured()) return { res: NextResponse.json({ error: "Server belum dikonfigurasi." }, { status: 503 }) };
  const user = await userFromRequest(req);
  if (!user) return { res: NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 }) };
  if (!(await isPremium(user.id))) {
    return { res: NextResponse.json({ error: "Sinkronisasi cloud memerlukan lisensi aktif." }, { status: 403 }) };
  }
  return { user };
}

export async function GET(req: Request) {
  const g = await guard(req);
  if (!g.user) return g.res;
  const { data, error } = await adminClient()
    .from("user_state")
    .select("data, updated_at")
    .eq("user_id", g.user.id)
    .maybeSingle();
  if (error) return NextResponse.json({ error: "Gagal membaca cadangan." }, { status: 500 });
  return NextResponse.json({ data: data?.data ?? null, updatedAt: data ? Date.parse(data.updated_at) : 0 });
}

export async function PUT(req: Request) {
  const g = await guard(req);
  if (!g.user) return g.res;
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return NextResponse.json({ error: "Data terlalu besar." }, { status: 413 });
  let body: { data?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Format data salah." }, { status: 400 });
  }
  const d = body.data as { version?: unknown } | undefined;
  if (!d || typeof d !== "object" || d.version !== 1) {
    return NextResponse.json({ error: "Format data salah." }, { status: 400 });
  }
  const now = new Date().toISOString();
  const { error } = await adminClient().from("user_state").upsert({ user_id: g.user.id, data: d, updated_at: now });
  if (error) return NextResponse.json({ error: "Gagal menyimpan cadangan." }, { status: 500 });
  return NextResponse.json({ ok: true, updatedAt: Date.parse(now) });
}
