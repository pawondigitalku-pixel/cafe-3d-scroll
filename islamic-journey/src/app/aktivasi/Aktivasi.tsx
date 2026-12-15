"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { Section } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { PREMIUM } from "@/lib/features";

export function Aktivasi() {
  const { user, session, premium, ready, refreshPremium, configured } = useAuth();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const activate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/license/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ code }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.premium) {
        await refreshPremium();
        setMsg({ ok: true, text: j.already ? "Akun ini sudah berlisensi." : "Lisensi aktif. Semua fitur sudah terbuka." });
        setCode("");
      } else setMsg({ ok: false, text: j.error ?? "Aktivasi gagal. Coba lagi." });
    } catch {
      setMsg({ ok: false, text: "Tidak ada koneksi. Aktivasi memerlukan internet." });
    }
    setBusy(false);
  };

  const checkEmail = async () => {
    setBusy(true);
    setMsg(null);
    await refreshPremium();
    setBusy(false);
  };

  return (
    <Section className="pt-10 max-w-lg">
      <h1 className="text-[1.75rem] font-semibold tracking-tight">Aktivasi lisensi</h1>
      <p className="mt-2 text-ink-2">Satu kali beli, berlaku seterusnya untuk akun Anda.</p>

      {!configured ? (
        <p className="panel p-5 mt-6 text-sm text-ink-2">Server lisensi belum dikonfigurasi.</p>
      ) : !ready ? (
        <div className="h-40 mt-6 rounded-2xl bg-paper-2 animate-pulse" />
      ) : !user ? (
        <div className="panel p-5 mt-6 space-y-3">
          <p>Masuk atau buat akun terlebih dahulu. Gunakan email yang sama dengan email pembelian.</p>
          <div className="flex gap-2">
            <Link href="/masuk?lanjut=/aktivasi" className="btn-primary inline-flex">Masuk</Link>
            <Link href="/daftar?lanjut=/aktivasi" className="btn-quiet">Daftar</Link>
          </div>
        </div>
      ) : premium ? (
        <div className="mt-6 rounded-2xl bg-emerald text-on-dark p-5 flex gap-4 items-start">
          <span className="grid place-items-center size-10 rounded-full bg-brass text-emerald-deep shrink-0">
            <Icon name="check" size={20} strokeWidth={2.4} />
          </span>
          <div>
            <p className="font-semibold">Lisensi aktif untuk {user.email}</p>
            <p className="text-sm text-on-dark-2 mt-1">Terima kasih telah mendukung Islamic Journey.</p>
            <Link href="/" className="inline-block mt-3 underline underline-offset-4 font-medium">Kembali ke beranda</Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6 mt-6">
          <div className="panel p-5 space-y-3">
            <h2 className="font-semibold">Membeli lewat Lynk.id dengan email {user.email}?</h2>
            <p className="text-sm text-ink-2">
              Lisensi terhubung otomatis setelah email akun dikonfirmasi. {!user.email_confirmed_at && "Email Anda belum dikonfirmasi: buka tautan konfirmasi di kotak masuk."}
            </p>
            <button className="btn-quiet" onClick={checkEmail} disabled={busy}>Periksa pembelian</button>
          </div>

          <form onSubmit={activate} className="panel p-5 space-y-3" noValidate>
            <h2 className="font-semibold">Punya kode lisensi?</h2>
            <label className="block">
              <span className="label">Kode lisensi</span>
              <input
                className="field font-mono tracking-wider uppercase"
                placeholder="IJ-XXXX-XXXX-XXXX"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={32}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </label>
            <button className="btn-primary inline-flex" disabled={busy || code.trim().length < 12}>{busy ? "Memeriksa…" : "Aktifkan"}</button>
          </form>

          {msg && (
            <p role="status" className={`text-sm ${msg.ok ? "text-ink" : "text-danger"}`}>
              {msg.text}
            </p>
          )}
        </div>
      )}

      <div className="mt-10">
        <h2 className="font-semibold">Yang terbuka dengan lisensi</h2>
        <ul className="mt-3 space-y-2">
          {Object.values(PREMIUM).map((f) => (
            <li key={f} className="flex items-center gap-3">
              <Icon name="check" size={18} className="text-sage" /> {f}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-2">
          Al-Qur&apos;an dan terjemahan, jadwal salat, kiblat, doa, dzikir, dan tasbih tetap gratis. Ada kendala? Lihat{" "}
          <Link href="/bantuan" className="underline underline-offset-4">bantuan pembelian</Link>.
        </p>
      </div>
    </Section>
  );
}
