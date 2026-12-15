import type { Metadata } from "next";
import { Jurnal } from "./Jurnal";

export const metadata: Metadata = { title: "Jurnal" };

export default function Page() {
  return <Jurnal />;
}
