"use client";

import { useActionState } from "react";
import { adminPage } from "@/data/content";
import { login, type LoginState } from "./actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="mt-8 space-y-4">
      <label className="block">
        <span className="text-sm font-semibold">{adminPage.login.label}</span>
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          autoFocus
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "login-error" : undefined}
          className="mt-2 block w-full rounded-2xl border-2 border-cocoa/15 bg-white px-4 py-3 text-base outline-none focus:border-cocoa"
        />
      </label>
      {state.error && (
        <p id="login-error" role="alert" className="text-sm font-semibold text-[#A3231F]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-cocoa px-6 py-3.5 font-semibold text-cream transition hover:bg-cocoa/90 disabled:opacity-60"
      >
        {adminPage.login.submit}
      </button>
    </form>
  );
}
