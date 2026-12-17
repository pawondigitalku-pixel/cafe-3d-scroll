import { NextResponse } from "next/server";
import { adminClient, backendConfigured } from "@/lib/server/supabase";
import { generateCode, hashCode, safeEqual } from "@/lib/server/license";
import { parseLynkPayload } from "@/lib/server/lynk";

export const dynamic = "force-dynamic";

/**
 * Menerima notifikasi pembelian dari Lynk.id.
 * Rahasia dikirim lewat header `x-webhook-secret` atau parameter `?token=` pada URL webhook.
 * Status bayar hanya dipercaya dari kiriman server yang lolos verifikasi ini, tidak pernah dari browser.
 */
export async function POST(req: Request) {
  const secret = process.env.LYNK_WEBHOOK_SECRET ?? "";
  if (!backendConfigured() || secret.length < 16) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }
  const given = req.headers.get("x-webhook-secret") ?? new URL(req.url).searchParams.get("token") ?? "";
  if (!safeEqual(given, secret)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const raw = await req.text();
  if (raw.length > 64_000) return NextResponse.json({ error: "too large" }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const db = adminClient();
  const ev = parseLynkPayload(body);
  await db
    .from("purchase_events")
    .upsert(
      { provider: "lynk", order_ref: ev?.orderRef ?? `unparsed-${Date.now()}`, payload: body, parsed: Boolean(ev) },
      { onConflict: "provider,order_ref", ignoreDuplicates: true },
    );

  if (!ev) return NextResponse.json({ ok: true, note: "payload tidak dikenali, disimpan untuk diperiksa" });
  if (!ev.paid) return NextResponse.json({ ok: true, note: "belum lunas" });

  // Idempoten: satu lisensi per order.
  const { data: existing } = await db.from("licenses").select("id").eq("order_ref", `lynk:${ev.orderRef}`).maybeSingle();
  if (existing) return NextResponse.json({ ok: true, duplicate: true });

  // Kode tetap dibuat (hanya hash yang disimpan); pembeli cukup daftar dengan email yang sama
  // dan lisensi terklaim otomatis setelah email diverifikasi.
  const { error } = await db.from("licenses").insert({
    code_hash: hashCode(generateCode()),
    status: "available",
    source: "lynk",
    order_ref: `lynk:${ev.orderRef}`,
    buyer_email: ev.email,
  });
  if (error && error.code !== "23505") return NextResponse.json({ error: "db" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
