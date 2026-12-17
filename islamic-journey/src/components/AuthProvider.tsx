"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase-browser";
import { disablePush } from "@/lib/push-client";

interface AuthState {
  configured: boolean;
  ready: boolean;
  user: User | null;
  session: Session | null;
  /** null = belum diketahui */
  premium: boolean | null;
  refreshPremium: () => Promise<void>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);
const ENT_KEY = "ij:ent";
// Status lisensi terakhir dipakai saat luring, paling lama 30 hari.
const OFFLINE_GRACE = 30 * 86400_000;

function cachedPremium(userId: string): boolean | null {
  try {
    const c = JSON.parse(localStorage.getItem(ENT_KEY) ?? "null");
    if (c?.userId === userId && Date.now() - c.checkedAt < OFFLINE_GRACE) return Boolean(c.premium);
  } catch {}
  return null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!supabase);
  const [premium, setPremium] = useState<boolean | null>(supabase ? null : false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
      setPremium(data.session ? cachedPremium(data.session.user.id) : false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s) setPremium((p) => p ?? cachedPremium(s.user.id));
      if (!s) {
        setPremium(false);
        localStorage.removeItem(ENT_KEY);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const refreshPremium = useCallback(async () => {
    if (!session) return;
    try {
      const res = await fetch("/api/license/status", { headers: { Authorization: `Bearer ${session.access_token}` } });
      if (!res.ok) throw new Error(String(res.status));
      const j = await res.json();
      setPremium(Boolean(j.premium));
      localStorage.setItem(ENT_KEY, JSON.stringify({ userId: session.user.id, premium: Boolean(j.premium), checkedAt: Date.now() }));
    } catch {
      setPremium(cachedPremium(session.user.id) ?? false);
    }
  }, [session]);

  useEffect(() => {
    if (!session) return;
    // refreshPremium hanya mengubah state setelah fetch selesai (asinkron).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refreshPremium();
  }, [session, refreshPremium]);

  const value = useMemo<AuthState>(
    () => ({
      configured: Boolean(supabase),
      ready,
      user: session?.user ?? null,
      session,
      premium,
      refreshPremium,
      signOut: async () => {
        // Pengingat push terikat ke akun: lepaskan dari perangkat ini sebelum keluar.
        await disablePush(session?.access_token).catch(() => {});
        await supabase?.auth.signOut();
      },
    }),
    [ready, session, premium, refreshPremium],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth di luar AuthProvider");
  return v;
}
