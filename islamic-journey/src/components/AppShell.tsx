"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { useData } from "@/lib/store";
import { PrayerNotifier } from "./PrayerNotifier";
import { SyncAgent } from "./SyncAgent";
import { PushAgent } from "./PushAgent";
import { NAV, MORE } from "@/lib/nav";

function isActive(path: string, href: string) {
  if (href === "/") return path === "/";
  if (href === "/menu") return MORE.some((m) => path.startsWith(m.href)) || path === "/menu";
  return path.startsWith(href);
}

function useOnline() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const set = () => setOnline(navigator.onLine);
    set();
    window.addEventListener("online", set);
    window.addEventListener("offline", set);
    return () => {
      window.removeEventListener("online", set);
      window.removeEventListener("offline", set);
    };
  }, []);
  return online;
}

function useServiceWorker() {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null);
  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloading) return;
      reloading = true;
      location.reload();
    });
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).then((reg) => {
      if (reg.waiting && navigator.serviceWorker.controller) setWaiting(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        w?.addEventListener("statechange", () => {
          if (w.state === "installed" && navigator.serviceWorker.controller) setWaiting(w);
        });
      });
      const t = setInterval(() => reg.update().catch(() => {}), 60 * 60_000);
      return () => clearInterval(t);
    });
  }, []);
  return waiting;
}

function useTheme() {
  const theme = useData().settings.theme;
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#04170F" : "#0B3326");
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const online = useOnline();
  const waiting = useServiceWorker();
  useTheme();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_1fr]">
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn-primary">
        Lewati ke isi
      </a>
      <aside className="hidden lg:flex flex-col gap-1 bg-emerald-deep text-on-dark px-4 py-6 sticky top-0 h-dvh">
        <Link href="/" className="flex items-center gap-2.5 px-3 mb-6">
          <Logo />
          <span className="font-semibold tracking-tight">Islamic Journey</span>
        </Link>
        {[...NAV.slice(0, 4), ...MORE].map((n) => (
          <Link key={n.href} href={n.href} aria-current={isActive(path, n.href) ? "page" : undefined} className="side-link">
            <Icon name={n.icon} size={20} />
            {n.label}
          </Link>
        ))}
      </aside>

      <div className="flex flex-col min-h-dvh min-w-0">
        {!online && (
          <div role="status" className="bg-brass text-emerald-deep text-sm text-center py-1.5 px-4">
            Anda sedang luring. Jadwal salat, kiblat, doa, dan surah yang sudah diunduh tetap bisa dibuka.
          </div>
        )}
        {waiting && (
          <div role="status" className="bg-emerald text-on-dark text-sm flex items-center justify-center gap-3 py-2 px-4">
            Versi baru Islamic Journey sudah siap.
            <button className="underline underline-offset-4 font-semibold" onClick={() => waiting.postMessage("SKIP_WAITING")}>
              Muat versi baru
            </button>
          </div>
        )}
        <main id="isi" className="flex-1 pb-28 lg:pb-12">
          {children}
        </main>
      </div>

      <nav aria-label="Navigasi utama" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-emerald-deep text-on-dark pb-[env(safe-area-inset-bottom)]">
        <ul className="grid grid-cols-5">
          {NAV.map((n) => {
            const active = isActive(path, n.href);
            return (
              <li key={n.href}>
                <Link href={n.href} aria-current={active ? "page" : undefined} className="tab-link">
                  <Icon name={n.icon} size={22} />
                  <span>{n.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <PrayerNotifier />
      <SyncAgent />
      <PushAgent />
    </div>
  );
}

export function Logo({ size = 28 }: { size?: number }) {
  // Lengkung busur matahari di atas cakrawala: motif yang sama dengan langit di Beranda.
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#0B3326" />
      <path d="M6 21a10 10 0 0 1 20 0" fill="none" stroke="#C2A15A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="22.5" cy="13.5" r="2.6" fill="#C2A15A" />
      <path d="M5 23.5h22" stroke="#EEF1E8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
