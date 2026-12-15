"use client";

import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { PREMIUM, type PremiumFeature } from "@/lib/features";
import { Icon } from "./Icon";

export function usePremium(): boolean | null {
  return useAuth().premium;
}

/** Menampilkan isi hanya untuk pengguna berlisensi; selain itu ajakan aktivasi. */
export function Premium({ feature, children, compact }: { feature: PremiumFeature; children: React.ReactNode; compact?: boolean }) {
  const { premium, user, ready } = useAuth();
  if (premium) return <>{children}</>;
  if (!ready || (user && premium === null)) {
    return <div className="h-32 rounded-2xl bg-paper-2 animate-pulse" aria-busy="true" />;
  }
  return <Locked feature={feature} signedIn={Boolean(user)} compact={compact} />;
}

export function Locked({ feature, signedIn, compact }: { feature: PremiumFeature; signedIn: boolean; compact?: boolean }) {
  return (
    <div className={`rounded-2xl border border-line bg-card ${compact ? "p-4" : "p-6"} flex gap-4 items-start`}>
      <span className="shrink-0 grid place-items-center size-10 rounded-full bg-emerald text-brass">
        <Icon name="lock" size={18} />
      </span>
      <div className="space-y-2">
        <p className="font-semibold">{PREMIUM[feature]} terbuka dengan lisensi</p>
        <p className="text-sm text-ink-2">
          Satu kali beli untuk seterusnya. {signedIn ? "Masukkan kode lisensi atau pakai email yang sama dengan pembelian." : "Masuk ke akun Anda untuk mengaktifkan lisensi."}
        </p>
        <Link href={signedIn ? "/aktivasi" : "/masuk?lanjut=/aktivasi"} className="btn-primary inline-flex">
          {signedIn ? "Aktifkan lisensi" : "Masuk"}
        </Link>
      </div>
    </div>
  );
}
