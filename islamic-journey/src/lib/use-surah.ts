"use client";

import { useEffect, useState } from "react";
import { fetchSurah, fetchSurahList, type SurahDetail, type SurahSummary } from "./quran";

const surahCache = new Map<number, Promise<SurahDetail>>();
let listCache: Promise<SurahSummary[]> | null = null;

export function loadSurah(n: number): Promise<SurahDetail> {
  let p = surahCache.get(n);
  if (!p) {
    p = fetchSurah(n);
    p.catch(() => surahCache.delete(n));
    surahCache.set(n, p);
  }
  return p;
}

export function loadSurahList(): Promise<SurahSummary[]> {
  if (!listCache) {
    listCache = fetchSurahList();
    listCache.catch(() => (listCache = null));
  }
  return listCache;
}

type State<T> = { data: T | null; error: string | null; loading: boolean };

function useAsync<T>(fn: (() => Promise<T>) | null, deps: unknown[]): State<T> & { retry: () => void } {
  const [n, setN] = useState(0);
  const key = JSON.stringify([...deps, n]);
  const [result, setResult] = useState<{ key: string; data: T | null; error: string | null } | null>(null);
  useEffect(() => {
    if (!fn) return;
    let alive = true;
    fn().then(
      (data) => alive && setResult({ key, data, error: null }),
      (e: Error) => alive && setResult({ key, data: null, error: e.message }),
    );
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const fresh = result?.key === key;
  return {
    data: fresh ? result.data : null,
    error: fresh ? result.error : null,
    loading: Boolean(fn) && !fresh,
    retry: () => setN((x) => x + 1),
  };
}

export const useSurah = (n: number | null) => useAsync(n ? () => loadSurah(n) : null, [n]);
export const useSurahList = () => useAsync(loadSurahList, []);
