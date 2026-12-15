import type { Metadata } from "next";
import { Aktivasi } from "./Aktivasi";

export const metadata: Metadata = { title: "Aktivasi lisensi", robots: { index: false } };

export default function Page() {
  return <Aktivasi />;
}
