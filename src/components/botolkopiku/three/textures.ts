import * as THREE from "three";
import { benefits, brand, variantSection, type Variant } from "@/data/content";
import { accentText } from "@/lib/color";

export type Fonts = { display: string; sans: string };

const W = 2048;
const H = 640;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Label botol: kanvas dibungkus melingkar di badan botol.
 * Tengah kanvas (x = W/2) menghadap ke depan; tepi kiri/kanan bertemu di belakang.
 */
export function drawLabel(v: Variant, f: Fonts): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  const brown = brand.colors.brown;
  const ink = accentText(v.accent, brown);

  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(0, 0, W, H);

  // pita aksen atas & bawah, seperti label asli
  ctx.fillStyle = v.accent;
  ctx.fillRect(0, 26, W, 14);
  ctx.fillRect(0, H - 40, W, 14);

  const cx = W / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = brown;
  ctx.font = `600 64px ${f.display}`;
  ctx.fillText(brand.name, cx, 128);

  ctx.globalAlpha = 0.6;
  ctx.font = `700 26px ${f.sans}`;
  ctx.letterSpacing = "8px";
  ctx.fillText(variantSection.categories[v.category].toUpperCase(), cx, 178);
  ctx.letterSpacing = "0px";
  ctx.globalAlpha = 1;

  ctx.fillStyle = ink;
  let size = 104;
  ctx.font = `700 ${size}px ${f.display}`;
  let lines = wrap(ctx, v.name, 620);
  if (lines.length > 1) {
    size = 88;
    ctx.font = `700 ${size}px ${f.display}`;
    lines = wrap(ctx, v.name, 640);
  }
  const lh = size * 0.98;
  const top = 340 - ((lines.length - 1) * lh) / 2;
  lines.forEach((l, i) => ctx.fillText(l, cx, top + i * lh));

  ctx.fillStyle = brown;
  const tagY = top + (lines.length - 1) * lh + 78;
  if (v.tagline) {
    ctx.font = `600 34px ${f.sans}`;
    ctx.fillText(v.tagline, cx, tagY);
  }
  if (v.byPartner) {
    ctx.font = `600 40px ${f.display}`;
    ctx.fillText(`${variantSection.partnerPrefix} ${brand.partner}`, cx, v.tagline ? tagY + 56 : tagY);
  }

  // titik-titik aksen kecil di bawah
  for (let i = -1; i <= 1; i++) {
    ctx.fillStyle = i === 0 ? v.accent : ink;
    ctx.beginPath();
    ctx.arc(cx + i * 30, H - 84, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // sisi belakang: keunggulan + akun
  ctx.fillStyle = brown;
  ctx.globalAlpha = 0.75;
  ctx.font = `600 30px ${f.sans}`;
  for (const edge of [0, W]) {
    benefits.forEach((b, i) => ctx.fillText(b, edge, 230 + i * 56));
    ctx.font = `700 30px ${f.display}`;
    ctx.fillText(`@${brand.instagram.botolkopiku}`, edge, 500);
    ctx.font = `600 30px ${f.sans}`;
  }
  ctx.globalAlpha = 1;
  return c;
}

/** Pita teks melingkar (transparan) di sekitar botol. */
export function drawRing(text: string, color: string, f: Fonts): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 4096;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = color;
  ctx.font = `600 76px ${f.display}`;
  ctx.textBaseline = "middle";
  const unit = ctx.measureText(text).width;
  const reps = Math.max(1, Math.round(c.width / unit));
  // regangkan sedikit supaya teks pas menyambung di sambungan
  ctx.setTransform(c.width / (unit * reps), 0, 0, 1, 0, 0);
  for (let i = 0; i < reps; i++) ctx.fillText(text, i * unit, 68);
  return c;
}

export function toTexture(canvas: HTMLCanvasElement, maxAniso: number) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  t.needsUpdate = true;
  return t;
}

export function readFonts(): Fonts {
  const css = getComputedStyle(document.documentElement);
  return {
    display: css.getPropertyValue("--font-fredoka").trim() || "ui-rounded, sans-serif",
    sans: css.getPropertyValue("--font-jakarta").trim() || "system-ui, sans-serif",
  };
}
