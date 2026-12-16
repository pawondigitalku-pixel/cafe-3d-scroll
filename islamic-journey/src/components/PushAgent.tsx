"use client";

import { useEffect } from "react";
import { useAuth } from "./AuthProvider";
import { useData } from "@/lib/store";
import { pushFlag, pushSupported, refreshPush } from "@/lib/push-client";

/** Menjaga preferensi jadwal di server tetap sama dengan Pengaturan perangkat ini. */
export function PushAgent() {
  const { session, premium } = useAuth();
  const { settings } = useData();
  const token = session?.access_token;
  const { location, method, madhab, adjust, notifyBeforeMin } = settings;

  useEffect(() => {
    if (!token || !premium || !pushSupported() || !pushFlag()) return;
    const t = setTimeout(() => refreshPush(token, settings).catch(() => {}), 3000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, premium, location, method, madhab, adjust, notifyBeforeMin]);

  return null;
}
