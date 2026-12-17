import type { Metadata } from "next";
import { DOA } from "@/content/doa";
import { publicKategori } from "@/content/policy";
import { DoaList } from "./DoaList";

export const metadata: Metadata = { title: "Doa harian" };

export default function Page() {
  // Disaring di server: bacaan yang belum terverifikasi tidak pernah dikirim ke browser.
  return <DoaList categories={DOA.map(publicKategori)} />;
}
