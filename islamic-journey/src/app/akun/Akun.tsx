"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { Section } from "@/components/ui";
import { supabase } from "@/lib/supabase-browser";
import { update } from "@/lib/store";

export function Akun() {
  const { user, ready, premium, signOut, configured } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [nameDraft, setName] = useState<string | null>(null);
  const [msg, setMsg] = useState(params.get("sandi") === "baru" ? "Kata sandi baru tersimpan." : "");

  useEffect(() => {
    if (ready && !user) router.replace("/masuk?lanjut=/akun");
  }, [ready, user, router]);

  if (!configured) return <Section className="pt-10"><p className="panel p-5">Layanan akun belum dikonfigurasi.</p></Section>;
  if (!ready || !user) return <Section className="pt-10"><div className="h-60 rounded-2xl bg-paper-2 animate-pulse" /></Section>;

  const name = nameDraft ?? String(user.user_metadata?.name ?? "");
  const saveName = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim().slice(0, 80);
    const { error } = await supabase!.auth.updateUser({ data: { name: n } });
    if (!error) {
      await supabase!.from("profiles").update({ display_name: n }).eq("id", user.id);
      update((d) => void (d.settings.name = n.split(" ")[0] ?? n));
    }
    setMsg(error ? "Gagal menyimpan nama." : "Nama tersimpan.");
  };

  return (
    <Section className="pt-10 max-w-lg space-y-6">
      <h1 className="text-[1.75rem] font-semibold tracking-tight">Akun</h1>
      {msg && <p role="status" className="rounded-xl bg-emerald/10 px-4 py-3 text-sm">{msg}</p>}

      <div className="panel p-5 space-y-1">
        <p className="text-sm text-ink-2">Email</p>
        <p className="font-medium break-all">{user.email}</p>
        {!user.email_confirmed_at && <p className="text-sm text-danger">Belum dikonfirmasi. Periksa kotak masuk email Anda.</p>}
      </div>

      <div className="panel p-5 space-y-3">
        <p className="text-sm text-ink-2">Status pembelian</p>
        <p className="font-semibold">{premium ? "Lisensi seumur hidup aktif" : premium === false ? "Belum berlisensi" : "Memeriksa…"}</p>
        {!premium && <Link href="/aktivasi" className="btn-primary inline-flex">Aktifkan lisensi</Link>}
      </div>

      <form onSubmit={saveName} className="panel p-5 space-y-3">
        <label className="block">
          <span className="label">Nama</span>
          <input className="field" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <button className="btn-quiet">Simpan nama</button>
      </form>

      <div className="panel px-5 py-2 divide-y divide-line">
        <Link href="/reset-sandi" className="flex items-center min-h-14">Ubah kata sandi</Link>
        <Link href="/pengaturan#data" className="flex items-center min-h-14">Sinkronisasi & cadangan</Link>
        <Link href="/bantuan#hapus-akun" className="flex items-center min-h-14">Hapus akun</Link>
        <button
          className="flex items-center min-h-14 w-full text-left text-danger font-medium"
          onClick={async () => {
            await signOut();
            router.replace("/");
          }}
        >
          Keluar
        </button>
      </div>
      <p className="text-sm text-ink-2">Keluar tidak menghapus catatan di perangkat ini.</p>
    </Section>
  );
}
