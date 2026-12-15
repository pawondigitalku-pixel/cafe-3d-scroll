import type { Metadata } from "next";
import { Suspense } from "react";
import { Akun } from "./Akun";

export const metadata: Metadata = { title: "Akun", robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <Akun />
    </Suspense>
  );
}
