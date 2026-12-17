import type { Metadata } from "next";
import { Jadwal } from "./Jadwal";
export const metadata: Metadata = { title: "Jadwal salat" };
export default function Page() {
  return <Jadwal />;
}
