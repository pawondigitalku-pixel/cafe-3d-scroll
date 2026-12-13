import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "bk_admin";
const SESSION_HOURS = 8;

const password = () => process.env.ADMIN_PASSWORD ?? "";
export const isAdminConfigured = () => password().length >= 8;

/** Kunci tanda tangan sesi diturunkan dari kata sandi: ganti sandi = semua sesi lama batal. */
const key = () => createHash("sha256").update(`bk-session:${password()}`).digest();

const sign = (payload: string) => createHmac("sha256", key()).update(payload).digest("base64url");

const safeEqual = (a: string, b: string) => {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
};

export function checkPassword(input: string): boolean {
  return isAdminConfigured() && safeEqual(input, password());
}

export async function createSession() {
  const exp = Date.now() + SESSION_HOURS * 3600_000;
  const value = `${exp}.${sign(String(exp))}`;
  (await cookies()).set(SESSION_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isLoggedIn(): Promise<boolean> {
  if (!isAdminConfigured()) return false;
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp));
}
