"use server";

import { revalidatePath } from "next/cache";
import { adminPage } from "@/data/content";
import { checkPassword, createSession, destroySession, isLoggedIn } from "@/lib/auth";
import {
  normalizeInstagram,
  normalizeWhatsapp,
  validateContact,
  type ContactSettings,
  type FieldErrors,
} from "@/lib/contact";
import { saveContactSettings } from "@/lib/settings";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const password = String(form.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // perlambat tebak-tebakan sandi
    return { error: adminPage.login.error };
  }
  await createSession();
  revalidatePath("/pengaturan");
  return {};
}

export async function logout() {
  await destroySession();
  revalidatePath("/pengaturan");
}

export type SaveState = {
  status?: "saved" | "invalid" | "expired" | "failed";
  errors?: FieldErrors;
  values?: ContactSettings;
};

export async function saveContact(_prev: SaveState, form: FormData): Promise<SaveState> {
  if (!(await isLoggedIn())) return { status: "expired" };

  const values: ContactSettings = {
    whatsappNumber: normalizeWhatsapp(String(form.get("whatsappNumber") ?? "")),
    whatsappMessage: String(form.get("whatsappMessage") ?? "").replace(/\r\n/g, "\n").trim(),
    instagramBotolkopiku: normalizeInstagram(String(form.get("instagramBotolkopiku") ?? "")),
    instagramNgurmaa: normalizeInstagram(String(form.get("instagramNgurmaa") ?? "")),
  };

  const errors = validateContact(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  try {
    await saveContactSettings(values);
  } catch (e) {
    console.error(e);
    return { status: "failed", values };
  }
  revalidatePath("/");
  return { status: "saved", values };
}
