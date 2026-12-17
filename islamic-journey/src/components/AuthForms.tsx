"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase-browser";
import { useAuth } from "./AuthProvider";
import { Section } from "./ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Tujuan setelah masuk: hanya jalur internal agar tidak bisa dipakai untuk mengalihkan ke situs lain. */
function safeNext(v: string | null): string {
  return v && v.startsWith("/") && !v.startsWith("//") ? v : "/akun";
}

function translate(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "Email atau kata sandi salah.";
  if (m.includes("email not confirmed")) return "Email belum dikonfirmasi. Buka tautan yang kami kirim ke email Anda.";
  if (m.includes("already registered") || m.includes("already been registered")) return "Email ini sudah terdaftar. Silakan masuk.";
  if (m.includes("password should be")) return "Kata sandi minimal 8 karakter.";
  if (m.includes("rate limit") || m.includes("too many")) return "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.";
  if (m.includes("same password")) return "Kata sandi baru harus berbeda dari yang lama.";
  return "Terjadi kendala. Periksa koneksi lalu coba lagi.";
}

function NotConfigured() {
  return (
    <div className="panel p-5 text-sm text-ink-2">
      Layanan akun belum dikonfigurasi di server ini. Fitur gratis tetap bisa dipakai tanpa akun.
    </div>
  );
}

function Shell({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <Section className="pt-10 max-w-md">
      <h1 className="text-[1.75rem] font-semibold tracking-tight">{title}</h1>
      {lead && <p className="mt-2 text-ink-2">{lead}</p>}
      <div className="mt-6">{children}</div>
    </Section>
  );
}

function Err({ msg }: { msg: string }) {
  return msg ? (
    <p role="alert" className="text-sm text-danger">
      {msg}
    </p>
  ) : null;
}

export function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("lanjut"));
  const { user, ready } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && user) router.replace(next);
  }, [ready, user, next, router]);

  if (!supabase) return <Shell title="Masuk"><NotConfigured /></Shell>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!EMAIL_RE.test(email.trim())) return setError("Masukkan alamat email yang valid.");
    if (!password) return setError("Masukkan kata sandi.");
    setBusy(true);
    const { error } = await supabase!.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) return setError(translate(error.message));
    router.replace(next);
  };

  return (
    <Shell title="Masuk" lead="Masuk untuk mengaktifkan lisensi dan menyinkronkan catatan ibadah antarperangkat.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <label className="block">
          <span className="label">Email</span>
          <input className="field" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="block">
          <span className="label">Kata sandi</span>
          <input className="field" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <Err msg={error} />
        <button className="btn-primary flex w-full" disabled={busy}>{busy ? "Memproses…" : "Masuk"}</button>
      </form>
      <div className="mt-6 flex flex-col gap-2 text-sm">
        <Link href="/lupa-sandi" className="underline underline-offset-4">Lupa kata sandi?</Link>
        <p className="text-ink-2">
          Belum punya akun?{" "}
          <Link href={`/daftar?lanjut=${encodeURIComponent(next)}`} className="underline underline-offset-4 text-ink font-medium">Daftar</Link>
        </p>
      </div>
    </Shell>
  );
}

export function SignUpForm() {
  const params = useSearchParams();
  const next = safeNext(params.get("lanjut"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const router = useRouter();

  if (!supabase) return <Shell title="Daftar"><NotConfigured /></Shell>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) return setError("Isi nama panggilan Anda.");
    if (!EMAIL_RE.test(email.trim())) return setError("Masukkan alamat email yang valid.");
    if (password.length < 8) return setError("Kata sandi minimal 8 karakter.");
    if (!agree) return setError("Setujui ketentuan penggunaan dan kebijakan privasi untuk melanjutkan.");
    setBusy(true);
    const site = process.env.NEXT_PUBLIC_SITE_URL || location.origin;
    const { data, error } = await supabase!.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { name: name.trim().slice(0, 80) }, emailRedirectTo: `${site}${next}` },
    });
    setBusy(false);
    if (error) return setError(translate(error.message));
    if (data.session) router.replace(next);
    else setSent(true);
  };

  if (sent) {
    return (
      <Shell title="Periksa email Anda">
        <div className="panel p-5 space-y-2">
          <p>Kami mengirim tautan konfirmasi ke <strong>{email.trim()}</strong>.</p>
          <p className="text-sm text-ink-2">Buka tautan itu untuk mengaktifkan akun. Bila Anda membeli dengan email yang sama, lisensi akan aktif otomatis setelah email dikonfirmasi.</p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell title="Daftar" lead="Gunakan email yang sama dengan email pembelian agar lisensi terhubung otomatis.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <label className="block">
          <span className="label">Nama panggilan</span>
          <input className="field" autoComplete="nickname" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block">
          <span className="label">Email</span>
          <input className="field" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="block">
          <span className="label">Kata sandi (minimal 8 karakter)</span>
          <input className="field" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label className="flex items-start gap-3 text-sm cursor-pointer">
          <input type="checkbox" className="mt-1 size-5 accent-[var(--emerald)]" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>
            Saya menyetujui <Link href="/ketentuan" className="underline underline-offset-4">ketentuan penggunaan</Link> dan{" "}
            <Link href="/privasi" className="underline underline-offset-4">kebijakan privasi</Link>.
          </span>
        </label>
        <Err msg={error} />
        <button className="btn-primary flex w-full" disabled={busy}>{busy ? "Memproses…" : "Buat akun"}</button>
      </form>
      <p className="mt-6 text-sm text-ink-2">
        Sudah punya akun? <Link href={`/masuk?lanjut=${encodeURIComponent(next)}`} className="underline underline-offset-4 text-ink font-medium">Masuk</Link>
      </p>
    </Shell>
  );
}

export function ForgotForm() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  if (!supabase) return <Shell title="Lupa kata sandi"><NotConfigured /></Shell>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!EMAIL_RE.test(email.trim())) return setError("Masukkan alamat email yang valid.");
    setBusy(true);
    const site = process.env.NEXT_PUBLIC_SITE_URL || location.origin;
    const { error } = await supabase!.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${site}/reset-sandi` });
    setBusy(false);
    // Pesan sama untuk email terdaftar maupun tidak, agar daftar pengguna tidak bisa ditebak.
    if (error && /rate limit|too many/i.test(error.message)) return setError(translate(error.message));
    setSent(true);
  };

  return (
    <Shell title="Lupa kata sandi" lead="Kami akan mengirim tautan untuk membuat kata sandi baru.">
      {sent ? (
        <div className="panel p-5">Bila email tersebut terdaftar, tautan pemulihan sudah dikirim. Periksa juga folder spam.</div>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <label className="block">
            <span className="label">Email akun</span>
            <input className="field" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <Err msg={error} />
          <button className="btn-primary flex w-full" disabled={busy}>{busy ? "Mengirim…" : "Kirim tautan"}</button>
        </form>
      )}
    </Shell>
  );
}

export function ResetForm() {
  const router = useRouter();
  const { user, ready } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!supabase) return <Shell title="Kata sandi baru"><NotConfigured /></Shell>;

  if (ready && !user) {
    return (
      <Shell title="Kata sandi baru">
        <div className="panel p-5 space-y-3">
          <p>Tautan pemulihan tidak valid atau sudah kedaluwarsa.</p>
          <Link href="/lupa-sandi" className="btn-primary inline-flex">Minta tautan baru</Link>
        </div>
      </Shell>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) return setError("Kata sandi minimal 8 karakter.");
    if (password !== confirm) return setError("Konfirmasi kata sandi tidak sama.");
    setBusy(true);
    const { error } = await supabase!.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(translate(error.message));
    router.replace("/akun?sandi=baru");
  };

  return (
    <Shell title="Kata sandi baru">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <label className="block">
          <span className="label">Kata sandi baru</span>
          <input className="field" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label className="block">
          <span className="label">Ulangi kata sandi</span>
          <input className="field" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </label>
        <Err msg={error} />
        <button className="btn-primary flex w-full" disabled={busy || !ready}>{busy ? "Menyimpan…" : "Simpan kata sandi"}</button>
      </form>
    </Shell>
  );
}
