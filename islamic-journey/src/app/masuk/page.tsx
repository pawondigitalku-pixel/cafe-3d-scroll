import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Masuk", robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  );
}
