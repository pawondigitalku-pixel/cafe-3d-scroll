"use client";

import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";
import { Icon } from "./Icon";

export function PageHeader({ title, back, children, lead }: { title: string; back?: string; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="px-5 pt-6 pb-4 max-w-3xl mx-auto w-full">
      <div className="flex items-center gap-2">
        {back && (
          <Link href={back} className="-ml-2 grid place-items-center size-11 rounded-full hover:bg-paper-2" aria-label="Kembali">
            <Icon name="back" />
          </Link>
        )}
        <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">{title}</h1>
        <div className="ml-auto flex items-center gap-2">{children}</div>
      </div>
      {lead && <p className="mt-2 text-ink-2 max-w-[60ch]">{lead}</p>}
    </header>
  );
}

export function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`px-5 max-w-3xl mx-auto w-full ${className}`}>{children}</section>;
}

const clocks = new Map<number, { now: Date; listeners: Set<() => void>; timer?: ReturnType<typeof setInterval> }>();

function clock(ms: number) {
  let c = clocks.get(ms);
  if (!c) clocks.set(ms, (c = { now: new Date(), listeners: new Set() }));
  return c;
}

/** Waktu saat ini, diperbarui tiap `ms`. null sebelum hidrasi agar server dan klien sama. */
export function useNow(ms = 1000): Date | null {
  return useSyncExternalStore(
    useCallback(
      (l: () => void) => {
        const c = clock(ms);
        c.listeners.add(l);
        if (!c.timer) {
          c.now = new Date();
          c.timer = setInterval(() => {
            c.now = new Date();
            c.listeners.forEach((x) => x());
          }, ms);
        }
        return () => {
          c.listeners.delete(l);
          if (!c.listeners.size) {
            clearInterval(c.timer);
            c.timer = undefined;
          }
        };
      },
      [ms],
    ),
    () => clock(ms).now,
    () => null,
  );
}

export function Arabic({ children, size, className = "" }: { children: React.ReactNode; size?: number; className?: string }) {
  return (
    <p lang="ar" dir="rtl" className={`arabic ${className}`} style={{ fontSize: size ? `${size}px` : "var(--arabic-size, 30px)" }}>
      {children}
    </p>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)} className="h-2 rounded-full bg-paper-2 overflow-hidden">
      <div className="h-full rounded-full bg-sage" style={{ width: `${v * 100}%` }} />
    </div>
  );
}

export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <label className="flex items-center justify-between gap-4 py-3 min-h-12 cursor-pointer">
      <span>
        <span className="block font-medium">{label}</span>
        {hint && <span className="block text-sm text-ink-2">{hint}</span>}
      </span>
      <span className="relative inline-flex shrink-0">
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="w-12 h-7 rounded-full bg-line peer-checked:bg-emerald transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-brass" />
        <span className="absolute top-1 left-1 size-5 rounded-full bg-card shadow transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="panel p-6 text-center space-y-2">
      <p className="font-semibold">{title}</p>
      {children && <div className="text-sm text-ink-2 space-y-3">{children}</div>}
    </div>
  );
}
