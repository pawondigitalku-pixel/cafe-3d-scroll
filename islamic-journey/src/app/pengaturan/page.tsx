import type { Metadata } from "next";
import { Pengaturan } from "./Pengaturan";

export const metadata: Metadata = { title: "Pengaturan" };

export default function Page() {
  return <Pengaturan />;
}
