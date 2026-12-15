import "server-only";
import { adminClient } from "./supabase";

export async function isPremium(userId: string): Promise<boolean> {
  const { data, error } = await adminClient()
    .from("entitlements")
    .select("user_id")
    .eq("user_id", userId)
    .is("revoked_at", null)
    .maybeSingle();
  if (error) throw error;
  return Boolean(data);
}
