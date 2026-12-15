import type { Metadata } from "next";
import { DoaList } from "./DoaList";
export const metadata: Metadata = { title: "Doa harian" };
export default function Page() {
  return <DoaList />;
}
