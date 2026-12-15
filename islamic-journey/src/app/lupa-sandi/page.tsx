import type { Metadata } from "next";
import { Suspense } from "react";
import { ForgotForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Lupa kata sandi", robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <ForgotForm />
    </Suspense>
  );
}
