import { notFound } from "next/navigation";
import { DZIKIR } from "@/content/dzikir";
import { publicKategori } from "@/content/policy";
import { DzikirSession } from "./DzikirSession";

export function generateStaticParams() {
  return DZIKIR.map((k) => ({ kategori: k.id }));
}

export default async function Page({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  const kat = DZIKIR.find((k) => k.id === kategori);
  if (!kat) notFound();
  return <DzikirSession kat={publicKategori(kat)} />;
}
