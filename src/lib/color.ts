/** Campur dua warna hex. t=0 → a, t=1 → b. */
export function mixHex(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (p: number, s: number) => (p >> s) & 255;
  const out = [16, 8, 0].map((s) => Math.round(ch(pa, s) * (1 - t) + ch(pb, s) * t));
  return "#" + out.map((v) => v.toString(16).padStart(2, "0")).join("");
}

/** Warna teks aksen yang tetap terbaca di atas putih/krem (sama dengan CSS color-mix 70%). */
export const accentText = (accent: string, brown: string) => mixHex(accent, brown, 0.3);
