import { NextResponse } from "next/server";
import { backendConfigured, userFromRequest, adminClient } from "@/lib/server/supabase";
import { isPremium } from "@/lib/server/entitlement";

export const dynamic = "force-dynamic";

/**
 * Status lisensi pengguna. Sekaligus mengklaim pembelian Lynk.id yang memakai email
 * akun ini — hanya bila email sudah terverifikasi.
 */
export async function GET(req: Request) {
  if (!backendConfigured()) return NextResponse.json({ premium: false, backend: false });
  const user = await userFromRequest(req);
  if (!user) return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });

  if (await isPremium(user.id)) return NextResponse.json({ premium: true, backend: true });

  if (user.email && user.email_confirmed_at) {
    const db = adminClient();
    const { data: lic } = await db
      .from("licenses")
      .select("id")
      .eq("buyer_email", user.email.toLowerCase())
      .eq("status", "available")
      .limit(1)
      .maybeSingle();
    if (lic) {
      const { data: claimed } = await db
        .from("licenses")
        .update({ status: "activated", user_id: user.id, activated_at: new Date().toISOString() })
        .eq("id", lic.id)
        .eq("status", "available")
        .select("id")
        .maybeSingle();
      if (claimed) {
        await db.from("entitlements").upsert({ user_id: user.id, license_id: lic.id, plan: "lifetime" });
        return NextResponse.json({ premium: true, backend: true, claimed: true });
      }
    }
  }
  return NextResponse.json({ premium: false, backend: true });
}
