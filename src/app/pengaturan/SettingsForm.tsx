"use client";

import { useActionState } from "react";
import { adminPage } from "@/data/content";
import {
  instagramProfileUrl,
  LIMITS,
  whatsappUrl,
  type ContactSettings,
} from "@/lib/contact";
import { saveContact, type SaveState } from "./actions";

type Key = keyof ContactSettings;

export default function SettingsForm({ initial }: { initial: ContactSettings }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveContact, {});
  const values = state.values ?? initial;
  const errors = state.errors ?? {};

  const field = (key: Key, input: React.ReactNode, link?: string | null) => {
    const f = adminPage.fields[key];
    return (
      <div>
        <label htmlFor={key} className="text-sm font-semibold">
          {f.label}
        </label>
        <p id={`${key}-hint`} className="mt-0.5 text-sm text-cocoa/75">
          {f.hint}
        </p>
        <div className="mt-2">{input}</div>
        {errors[key] && (
          <p id={`${key}-error`} className="mt-1.5 text-sm font-semibold text-[#A3231F]">
            {errors[key]}
          </p>
        )}
        {link && !errors[key] && (
          <a href={link} target="_blank" rel="noreferrer" className="mt-1.5 inline-block text-sm font-semibold underline underline-offset-4">
            {adminPage.test} ↗
          </a>
        )}
      </div>
    );
  };

  const inputProps = (key: Key) => ({
    id: key,
    name: key,
    defaultValue: values[key],
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-hint ${key}-error` : `${key}-hint`,
    className:
      "block w-full rounded-2xl border-2 border-cocoa/15 bg-white px-4 py-3 text-base outline-none focus:border-cocoa aria-[invalid=true]:border-[#A3231F]",
  });

  return (
    // key: isi ulang form dengan nilai yang sudah dinormalisasi setelah disimpan
    <form key={JSON.stringify(values)} action={action} className="mt-8 space-y-7">
      {field("whatsappNumber", <input {...inputProps("whatsappNumber")} inputMode="tel" autoComplete="off" placeholder="0812 3456 7890" />, whatsappUrl(values))}
      {field("whatsappMessage", <textarea {...inputProps("whatsappMessage")} rows={6} maxLength={LIMITS.message} />)}
      {field(
        "instagramBotolkopiku",
        <input {...inputProps("instagramBotolkopiku")} autoComplete="off" autoCapitalize="none" spellCheck={false} />,
        instagramProfileUrl(values.instagramBotolkopiku),
      )}
      {field(
        "instagramNgurmaa",
        <input {...inputProps("instagramNgurmaa")} autoComplete="off" autoCapitalize="none" spellCheck={false} />,
        instagramProfileUrl(values.instagramNgurmaa),
      )}

      <div aria-live="polite" className="min-h-6 text-sm font-semibold">
        {state.status === "saved" && <p className="text-[#2F6B2A]">{adminPage.saved}</p>}
        {state.status === "invalid" && <p className="text-[#A3231F]">{adminPage.invalid}</p>}
        {state.status === "failed" && <p className="text-[#A3231F]">{adminPage.saveFailed}</p>}
        {state.status === "expired" && <p className="text-[#A3231F]">{adminPage.sessionExpired}</p>}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-cocoa px-6 py-3.5 font-semibold text-cream transition hover:bg-cocoa/90 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {adminPage.save}
      </button>
    </form>
  );
}
