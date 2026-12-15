import "server-only";
import { createHash, randomInt, timingSafeEqual } from "node:crypto";

// Tanpa 0/O/1/I/L agar mudah diketik.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function generateCode(): string {
  const block = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `IJ-${block()}-${block()}-${block()}`;
}

/** Huruf besar, buang spasi/strip, lalu format ulang. Mengembalikan null bila bentuknya salah. */
export function normalizeCode(input: string): string | null {
  const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = raw.startsWith("IJ") ? raw.slice(2) : raw;
  if (body.length !== 12 || [...body].some((c) => !ALPHABET.includes(c))) return null;
  return `IJ-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8)}`;
}

export function hashCode(code: string): string {
  return createHash("sha256").update(`islamic-journey:${code}`).digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}
