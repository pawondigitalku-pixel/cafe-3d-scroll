"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { setData, update, useData, useHydrated } from "@/lib/store";
import { METHODS, type MethodId } from "@/lib/prayer";
import { QARI_NAMES } from "@/lib/quran";
import { exportBackup, parseBackup, syncMeta, syncNow } from "@/lib/sync";
import { VAPID_PUBLIC_KEY, disablePush, enablePush, pushFlag, pushSupported } from "@/lib/push-client";
import { PageHeader, Section, Toggle, Arabic } from "@/components/ui";
import { LocationPicker } from "@/components/LocationPicker";
import { useAuth } from "@/components/AuthProvider";
import { Icon } from "@/components/Icon";

const APP_VERSION = "1.0.0";

function Group({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <Section className="pt-6">
      <h2 id={id} className="text-sm font-semibold uppercase tracking-wider text-ink-2 mb-2 scroll-mt-6">{title}</h2>
      <div className="panel px-5 py-2 divide-y divide-line">{children}</div>
    </Section>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="py-4">{children}</div>;
}

export function Pengaturan() {
  const hydrated = useHydrated();
  const { settings } = useData();
  if (!hydrated) {
    return (
      <div>
        <PageHeader title="Pengaturan" />
        <Section><div className="h-96 rounded-2xl bg-paper-2 animate-pulse" /></Section>
      </div>
    );
  }
  const set = (fn: (s: typeof settings) => void) => update((d) => fn(d.settings));

  return (
    <div>
      <PageHeader title="Pengaturan" />
      <AccountCard />

      <Group title="Profil">
        <Row>
          <label className="block">
            <span className="label">Nama panggilan (untuk sapaan di Beranda)</span>
            <input className="field" maxLength={40} value={settings.name} onChange={(e) => set((s) => void (s.name = e.target.value))} />
          </label>
        </Row>
      </Group>

      <Group id="lokasi" title="Lokasi & jadwal salat">
        <Row>
          <p className="font-medium mb-1">Lokasi</p>
          <p className="text-sm text-ink-2 mb-3">{settings.location ? `${settings.location.label} (${settings.location.lat}, ${settings.location.lng})` : "Belum diatur"}</p>
          <LocationPicker />
        </Row>
        <Row>
          <label className="block">
            <span className="label">Metode perhitungan</span>
            <select className="field" value={settings.method} onChange={(e) => set((s) => void (s.method = e.target.value as MethodId))}>
              {(Object.keys(METHODS) as MethodId[]).map((m) => <option key={m} value={m}>{METHODS[m].label}</option>)}
            </select>
          </label>
          <p className="text-sm text-ink-2 mt-2">{METHODS[settings.method].detail}</p>
        </Row>
        <Row>
          <label className="block">
            <span className="label">Waktu Asar</span>
            <select className="field" value={settings.madhab} onChange={(e) => set((s) => void (s.madhab = e.target.value as "shafi" | "hanafi"))}>
              <option value="shafi">Jumhur (Syafi&apos;i, Maliki, Hanbali): bayangan 1× panjang benda</option>
              <option value="hanafi">Hanafi: bayangan 2× panjang benda</option>
            </select>
          </label>
        </Row>
        <Row>
          <p className="font-medium">Koreksi manual (menit)</p>
          <p className="text-sm text-ink-2 mb-3">Sesuaikan bila jadwal berbeda dengan masjid setempat.</p>
          <div className="grid grid-cols-5 gap-2">
            {(["fajr", "dhuhr", "asr", "maghrib", "isha"] as const).map((k) => (
              <label key={k} className="text-center">
                <span className="block text-xs text-ink-2 mb-1">{{ fajr: "Subuh", dhuhr: "Zuhur", asr: "Asar", maghrib: "Magrib", isha: "Isya" }[k]}</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={-30}
                  max={30}
                  className="field !px-1 text-center tnum"
                  value={settings.adjust[k]}
                  onChange={(e) => set((s) => void (s.adjust = { ...s.adjust, [k]: Math.max(-30, Math.min(30, Math.round(Number(e.target.value) || 0))) }))}
                />
              </label>
            ))}
          </div>
        </Row>
        <Row>
          <label className="block" id="hijriah">
            <span className="label">Koreksi tanggal Hijriah</span>
            <select className="field" value={settings.hijriOffset} onChange={(e) => set((s) => void (s.hijriOffset = Number(e.target.value)))}>
              <option value={-2}>Mundur 2 hari</option>
              <option value={-1}>Mundur 1 hari</option>
              <option value={0}>Tanpa koreksi (Umm al-Qura)</option>
              <option value={1}>Maju 1 hari</option>
              <option value={2}>Maju 2 hari</option>
            </select>
          </label>
          <p className="text-sm text-ink-2 mt-2">Penetapan awal bulan di Indonesia mengikuti sidang isbat dan bisa berbeda dengan kalender Umm al-Qura.</p>
        </Row>
      </Group>

      <Group title="Notifikasi">
        <NotifySettings />
      </Group>

      <Group title="Tampilan">
        <Row>
          <span className="label">Tema</span>
          <div className="flex gap-2" role="group" aria-label="Tema">
            {([["system", "Ikuti perangkat"], ["light", "Terang"], ["dark", "Gelap"]] as const).map(([v, l]) => (
              <button key={v} aria-pressed={settings.theme === v} className="chip" onClick={() => set((s) => void (s.theme = v))}>
                {l}
              </button>
            ))}
          </div>
        </Row>
        <Row>
          <label className="block">
            <span className="label">Ukuran tulisan Arab: {settings.arabicSize}px</span>
            <input
              type="range"
              min={22}
              max={48}
              step={2}
              className="w-full accent-[var(--emerald)]"
              value={settings.arabicSize}
              onChange={(e) => {
                const v = Number(e.target.value);
                set((s) => void (s.arabicSize = v));
                document.documentElement.style.setProperty("--arabic-size", `${v}px`);
              }}
            />
          </label>
          <Arabic size={settings.arabicSize} className="mt-2">بِسْمِ اللَّهِ</Arabic>
        </Row>
        <Toggle label="Tampilkan latin" checked={settings.showLatin} onChange={(v) => set((s) => void (s.showLatin = v))} />
        <Toggle label="Tampilkan terjemahan" checked={settings.showTranslation} onChange={(v) => set((s) => void (s.showTranslation = v))} />
        <Row>
          <label className="block">
            <span className="label">Bahasa</span>
            <select className="field" value={settings.language} disabled>
              <option value="id">Bahasa Indonesia</option>
            </select>
          </label>
          <p className="text-sm text-ink-2 mt-2">Bahasa lain direncanakan pada pembaruan berikutnya.</p>
        </Row>
      </Group>

      <Group title="Audio">
        <Row>
          <label className="block">
            <span className="label">Qari murottal</span>
            <select className="field" value={settings.qari} onChange={(e) => set((s) => void (s.qari = e.target.value))}>
              {Object.entries(QARI_NAMES).map(([id, n]) => <option key={id} value={id}>{n}</option>)}
            </select>
          </label>
          <p className="text-sm text-ink-2 mt-2">Audio diputar dari server EQuran.id dan memerlukan internet kecuali sudah tersimpan.</p>
        </Row>
      </Group>

      <Group id="data" title="Data, sinkronisasi & cadangan">
        <SyncRow />
        <BackupRows />
      </Group>

      <Group title="Tentang">
        <Row>
          <p className="font-medium">Islamic Journey {APP_VERSION}</p>
          <p className="text-sm text-ink-2 mt-1">
            Teks Al-Qur&apos;an, terjemahan Kemenag RI, tafsir, dan audio dari API EQuran.id. Jadwal salat dihitung di perangkat dengan pustaka adhan. Rujukan setiap doa dan dzikir dicantumkan di bawah bacaannya.
          </p>
        </Row>
        <LinkRow href="/bantuan" label="Bantuan & pembelian" />
        <LinkRow href="/ketentuan" label="Ketentuan penggunaan" />
        <LinkRow href="/privasi" label="Kebijakan privasi" />
      </Group>
    </div>
  );
}

function LinkRow({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="flex items-center justify-between min-h-14 hover:text-emerald">
      {label}
      <Icon name="chevron" size={18} />
    </Link>
  );
}

function AccountCard() {
  const { configured, ready, user, premium } = useAuth();
  if (!configured) return null;
  return (
    <Section>
      <Link href={user ? "/akun" : "/masuk?lanjut=/pengaturan"} className="flex items-center gap-4 rounded-2xl bg-emerald text-on-dark p-5 hover:bg-emerald-deep">
        <span className="grid place-items-center size-11 rounded-full bg-white/10">
          <Icon name="user" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-semibold truncate">{!ready ? "…" : user ? user.email : "Masuk atau daftar"}</span>
          <span className="block text-sm text-on-dark-2">
            {!user ? "Untuk lisensi dan sinkronisasi" : premium ? "Lisensi aktif" : premium === false ? "Belum berlisensi" : "Memeriksa lisensi…"}
          </span>
        </span>
        <Icon name="chevron" size={18} />
      </Link>
    </Section>
  );
}

function usePushFlag() {
  return useSyncExternalStore(
    (l) => {
      window.addEventListener("ij:push", l);
      return () => window.removeEventListener("ij:push", l);
    },
    pushFlag,
    () => false,
  );
}

function PushToggle() {
  const { configured, user, premium, session } = useAuth();
  const { settings } = useData();
  const on = usePushFlag();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  if (!configured || !VAPID_PUBLIC_KEY) return null;

  const hint = "Dikirim dari server, tetap muncul walau aplikasi ditutup.";
  if (!user || !premium) {
    return (
      <Row>
        <p className="font-medium">Pengingat saat aplikasi tertutup</p>
        <p className="text-sm text-ink-2 mt-1">{hint} Tersedia dengan lisensi.</p>
        <Link href={user ? "/aktivasi" : "/masuk?lanjut=/pengaturan"} className="btn-quiet mt-3">{user ? "Aktifkan lisensi" : "Masuk"}</Link>
      </Row>
    );
  }
  if (!pushSupported()) {
    return (
      <Row>
        <p className="font-medium">Pengingat saat aplikasi tertutup</p>
        <p className="text-sm text-ink-2 mt-1">Browser ini belum mendukung. Di iPhone/iPad, pasang aplikasi ke Layar Utama terlebih dahulu (iOS 16.4 ke atas), lalu buka dari ikonnya.</p>
      </Row>
    );
  }

  const toggle = async (v: boolean) => {
    setMsg("");
    setBusy(true);
    try {
      if (v) await enablePush(session!.access_token, settings);
      else await disablePush(session?.access_token);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Gagal mengatur pengingat.");
    }
    setBusy(false);
  };

  return (
    <div className={busy ? "opacity-60 pointer-events-none" : ""}>
      <Toggle label="Pengingat saat aplikasi tertutup" hint={hint} checked={on} onChange={toggle} />
      {msg && <p role="alert" className="text-sm text-danger pb-3">{msg}</p>}
    </div>
  );
}

function NotifySettings() {
  const { settings } = useData();
  const pushOn = usePushFlag();
  const [msg, setMsg] = useState("");
  const supported = typeof Notification !== "undefined";

  const toggle = async (v: boolean) => {
    setMsg("");
    if (!v) return update((d) => void (d.settings.notify = false));
    if (!supported) return setMsg("Browser ini tidak mendukung notifikasi.");
    const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
    if (perm !== "granted") return setMsg("Izin notifikasi ditolak. Aktifkan lewat pengaturan situs di browser.");
    if (!settings.location) setMsg("Atur lokasi terlebih dahulu agar waktu pengingat tepat.");
    update((d) => void (d.settings.notify = true));
  };

  return (
    <>
      <Toggle label="Pengingat waktu salat" hint="Muncul saat aplikasi terbuka atau masih berjalan di latar belakang." checked={settings.notify} onChange={toggle} />
      <PushToggle />
      {(settings.notify || pushOn) && (
        <Row>
          <label className="block">
            <span className="label">Ingatkan</span>
            <select className="field" value={settings.notifyBeforeMin} onChange={(e) => update((d) => void (d.settings.notifyBeforeMin = Number(e.target.value)))}>
              <option value={0}>Tepat saat masuk waktu</option>
              <option value={5}>5 menit sebelumnya</option>
              <option value={10}>10 menit sebelumnya</option>
              <option value={15}>15 menit sebelumnya</option>
            </select>
          </label>
        </Row>
      )}
      <Row>
        {msg && <p role="alert" className="text-sm text-danger mb-2">{msg}</p>}
        <p className="text-sm text-ink-2">
          Browser dan sistem operasi dapat menunda atau menghentikan pengingat untuk menghemat baterai, terutama di iOS. Jangan jadikan aplikasi ini satu-satunya pengingat salat.
        </p>
      </Row>
    </>
  );
}

function useSyncMeta() {
  const raw = useSyncExternalStore(
    (l) => {
      window.addEventListener("ij:synced", l);
      window.addEventListener("storage", l);
      return () => {
        window.removeEventListener("ij:synced", l);
        window.removeEventListener("storage", l);
      };
    },
    () => localStorage.getItem("ij:sync"),
    () => null,
  );
  return raw ? syncMeta() : null;
}

function SyncRow() {
  const { user, session, premium, configured } = useAuth();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const { settings } = useData();
  const meta = useSyncMeta();

  if (!configured) return null;
  if (!user || !premium) {
    return (
      <Row>
        <p className="font-medium">Sinkronisasi cloud</p>
        <p className="text-sm text-ink-2 mt-1">Simpan catatan di cloud dan pakai di beberapa perangkat. Tersedia dengan lisensi.</p>
        <Link href={user ? "/aktivasi" : "/masuk?lanjut=/aktivasi"} className="btn-quiet mt-3">{user ? "Aktifkan lisensi" : "Masuk"}</Link>
      </Row>
    );
  }

  const run = async () => {
    if (!session) return;
    setBusy(true);
    setMsg("");
    try {
      const r = await syncNow(session.access_token);
      setMsg(r === "pulled" ? "Data dari cloud sudah dipakai di perangkat ini." : r === "pushed" ? "Data perangkat ini sudah tersimpan di cloud." : "Data sudah sama.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Sinkronisasi gagal.");
    }
    setBusy(false);
  };

  return (
    <Row>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-medium">Sinkronisasi cloud</p>
          <p className="text-sm text-ink-2">{meta ? `Terakhir: ${new Date(meta.at).toLocaleString("id-ID")}` : "Belum pernah disinkronkan"}</p>
        </div>
        <button className="btn-quiet shrink-0" onClick={run} disabled={busy}>
          <Icon name="cloud" size={18} /> {busy ? "Menyinkronkan…" : "Sinkronkan"}
        </button>
      </div>
      {msg && <p role="status" className="text-sm mt-2">{msg}</p>}
      <Toggle
        label="Sinkronkan otomatis"
        hint="Saat aplikasi dibuka, saat kembali daring, dan sesaat setelah ada perubahan."
        checked={settings.autoSync}
        onChange={(v) => update((d) => void (d.settings.autoSync = v))}
      />
      <p className="text-xs text-ink-2">Bila dua perangkat diubah sebelum sinkron, data yang paling akhir diubah yang dipakai.</p>
    </Row>
  );
}

function BackupRows() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  const download = () => {
    const url = URL.createObjectURL(exportBackup());
    const a = document.createElement("a");
    a.href = url;
    a.download = `islamic-journey-cadangan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg("Berkas cadangan diunduh.");
  };

  const restore = async (f: File) => {
    setMsg("");
    if (f.size > 2_000_000) return setMsg("Berkas terlalu besar.");
    try {
      const d = parseBackup(await f.text());
      if (!confirm("Data di perangkat ini akan diganti dengan isi cadangan. Lanjutkan?")) return;
      setData(d);
      setMsg("Cadangan berhasil dipulihkan.");
    } catch (e) {
      setMsg(e instanceof Error && e.message.includes("cadangan") ? e.message : "Berkas tidak bisa dibaca.");
    }
  };

  const reset = () => {
    if (!confirm("Hapus semua catatan, bookmark, dan pengaturan di perangkat ini? Data cloud tidak ikut terhapus.")) return;
    localStorage.removeItem("ij:data:v1");
    localStorage.removeItem("ij:sync");
    location.reload();
  };

  return (
    <>
      <Row>
        <p className="font-medium">Cadangan di perangkat</p>
        <p className="text-sm text-ink-2 mt-1">Semua catatan tersimpan di browser perangkat ini. Unduh cadangan secara berkala, terutama sebelum menghapus data browser.</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button className="btn-quiet" onClick={download}>Unduh cadangan</button>
          <button className="btn-quiet" onClick={() => fileRef.current?.click()}>Pulihkan dari berkas</button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} onChange={(e) => { const f = e.target.files?.[0]; if (f) restore(f); e.target.value = ""; }} />
        </div>
        {msg && <p role="status" className="text-sm mt-2">{msg}</p>}
      </Row>
      <Row>
        <button className="text-danger font-medium min-h-11" onClick={reset}>Hapus data di perangkat ini</button>
      </Row>
    </>
  );
}
