import type { Metadata } from "next";
import Link from "next/link";
import { adminPage, brand } from "@/data/content";
import { isAdminConfigured, isLoggedIn } from "@/lib/auth";
import { getContactSettings } from "@/lib/settings";
import { logout } from "./actions";
import LoginForm from "./LoginForm";
import SettingsForm from "./SettingsForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${adminPage.title} · ${brand.name}`,
  robots: { index: false, follow: false },
};

export default async function SettingsPage() {
  const configured = isAdminConfigured();
  const loggedIn = configured && (await isLoggedIn());

  return (
    <main className="min-h-dvh px-5 py-10 sm:py-16">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="font-display text-xl font-semibold">
            {brand.name}
          </Link>
          {loggedIn && (
            <form action={logout}>
              <button className="rounded-full border-2 border-cocoa/20 px-4 py-1.5 text-sm font-semibold hover:border-cocoa">
                {adminPage.logout}
              </button>
            </form>
          )}
        </div>

        <section className="mt-8 rounded-[2rem] bg-white p-6 shadow-[0_20px_60px_-30px_rgba(74,44,32,0.35)] sm:p-10">
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">{adminPage.title}</h1>

          {!configured ? (
            <>
              <h2 className="mt-6 font-semibold">{adminPage.notConfigured.title}</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-cocoa/80">
                {adminPage.notConfigured.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </>
          ) : loggedIn ? (
            <>
              <p className="mt-3 text-cocoa/75">{adminPage.lede}</p>
              <SettingsForm initial={await getContactSettings()} />
            </>
          ) : (
            <LoginForm />
          )}
        </section>

        <Link href="/" className="mt-6 inline-block text-sm font-semibold underline underline-offset-4">
          ← {adminPage.viewSite}
        </Link>
      </div>
    </main>
  );
}
