import { NextResponse } from "next/server";
import { adminClient, backendConfigured } from "@/lib/server/supabase";
import { pushConfigured, webPush } from "@/lib/server/push";
import { safeEqual } from "@/lib/server/license";
import { dueReminder, type ReminderPrefs } from "@/lib/push-schedule";

export const dynamic = "force-dynamic";
export const maxDuration = 60;
const PAGE = 500;

/**
 * Dipanggil penjadwal tiap 5 menit dengan header `Authorization: Bearer <CRON_SECRET>`
 * (Vercel Cron mengirim header ini otomatis). Mengirim pengingat yang jatuh tempo
 * dan membersihkan langganan yang sudah tidak berlaku.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET ?? "";
  if (secret.length < 16 || !backendConfigured() || !pushConfigured()) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!safeEqual(given, secret)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const db = adminClient();
  const push = webPush();
  const now = new Date();
  let sent = 0;
  let removed = 0;
  let failed = 0;

  // Paginasi dengan kursor id agar baris yang dihapus di tengah jalan tidak membuat baris lain terlewat.
  for (let cursor = "00000000-0000-0000-0000-000000000000"; ; ) {
    const { data: subs, error } = await db
      .from("push_subscriptions")
      .select("id, endpoint, p256dh, auth, prefs, last_sent_at, user_id")
      .gt("id", cursor)
      .order("id")
      .limit(PAGE);
    if (error) return NextResponse.json({ error: "db" }, { status: 500 });
    if (!subs?.length) break;
    cursor = subs[subs.length - 1].id;

    // Hanya pengguna yang lisensinya masih aktif.
    const userIds = [...new Set(subs.map((s) => s.user_id))];
    const { data: ents } = await db.from("entitlements").select("user_id").in("user_id", userIds).is("revoked_at", null);
    const active = new Set((ents ?? []).map((e) => e.user_id));

    await Promise.all(
      subs.map(async (s) => {
        if (!active.has(s.user_id)) return;
        let due;
        try {
          due = dueReminder(s.prefs as ReminderPrefs, now, s.last_sent_at ? new Date(s.last_sent_at) : null);
        } catch {
          return;
        }
        if (!due) return;
        try {
          await push.sendNotification(
            { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
            JSON.stringify({ title: due.title, body: due.body, tag: "salat", url: "/jadwal" }),
            { TTL: 15 * 60, urgency: "high" },
          );
          await db.from("push_subscriptions").update({ last_sent_at: due.fireAt.toISOString() }).eq("id", s.id);
          sent++;
        } catch (e) {
          const code = (e as { statusCode?: number }).statusCode;
          if (code === 404 || code === 410) {
            await db.from("push_subscriptions").delete().eq("id", s.id);
            removed++;
          } else failed++;
        }
      }),
    );
    if (subs.length < PAGE) break;
  }
  return NextResponse.json({ ok: true, sent, removed, failed });
}
