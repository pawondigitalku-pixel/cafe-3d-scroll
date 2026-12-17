import { NextResponse } from "next/server";
import { adminClient, backendConfigured, userFromRequest } from "@/lib/server/supabase";
import { isPremium } from "@/lib/server/entitlement";
import { parseSubscribeBody, pushConfigured } from "@/lib/server/push";

export const dynamic = "force-dynamic";
const MAX_DEVICES = 10;

async function guard(req: Request) {
  if (!backendConfigured() || !pushConfigured()) {
    return { res: NextResponse.json({ error: "Pengingat push belum dikonfigurasi di server." }, { status: 503 }) };
  }
  const user = await userFromRequest(req);
  if (!user) return { res: NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 }) };
  if (!(await isPremium(user.id))) {
    return { res: NextResponse.json({ error: "Pengingat saat aplikasi tertutup memerlukan lisensi aktif." }, { status: 403 }) };
  }
  return { user };
}

/** Mendaftarkan atau memperbarui langganan push perangkat ini beserta preferensi jadwalnya. */
export async function PUT(req: Request) {
  const g = await guard(req);
  if (!g.user) return g.res;
  const raw = await req.text();
  if (raw.length > 8000) return NextResponse.json({ error: "Data terlalu besar." }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Format data salah." }, { status: 400 });
  }
  const parsed = parseSubscribeBody(body);
  if (!parsed) return NextResponse.json({ error: "Data langganan atau lokasi tidak sah." }, { status: 400 });

  const db = adminClient();
  const { data: existing } = await db.from("push_subscriptions").select("user_id").eq("endpoint", parsed.endpoint).maybeSingle();
  if (existing && existing.user_id !== g.user.id) {
    // Perangkat yang sama berpindah akun: langganan lama dilepas.
    await db.from("push_subscriptions").delete().eq("endpoint", parsed.endpoint);
  }
  if (!existing || existing.user_id !== g.user.id) {
    const { count } = await db.from("push_subscriptions").select("id", { count: "exact", head: true }).eq("user_id", g.user.id);
    if ((count ?? 0) >= MAX_DEVICES) {
      return NextResponse.json({ error: `Pengingat push aktif di maksimal ${MAX_DEVICES} perangkat.` }, { status: 409 });
    }
  }
  const { error } = await db.from("push_subscriptions").upsert(
    { user_id: g.user.id, endpoint: parsed.endpoint, p256dh: parsed.p256dh, auth: parsed.auth, prefs: parsed.prefs, updated_at: new Date().toISOString() },
    { onConflict: "endpoint" },
  );
  if (error) return NextResponse.json({ error: "Gagal menyimpan langganan." }, { status: 500 });
  return NextResponse.json({ ok: true });
}

/** Menghapus langganan perangkat ini. */
export async function DELETE(req: Request) {
  if (!backendConfigured()) return NextResponse.json({ ok: true });
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
  const body = await req.json().catch(() => null);
  const endpoint = typeof body?.endpoint === "string" ? body.endpoint.slice(0, 1000) : "";
  if (!endpoint) return NextResponse.json({ error: "Endpoint kosong." }, { status: 400 });
  await adminClient().from("push_subscriptions").delete().eq("endpoint", endpoint).eq("user_id", user.id);
  return NextResponse.json({ ok: true });
}
