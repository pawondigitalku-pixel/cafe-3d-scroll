import { notFound } from "next/navigation";
import { DZIKIR } from "@/content/dzikir";
import { DzikirSession } from "./DzikirSession";

export function generateStaticParams() {
  return DZIKIR.map((k) => ({ kategori: k.id }));
}

export default async function Page({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  if (!DZIKIR.some((k) => k.id === kategori)) notFound();
  return <DzikirSession id={kategori} />;
}
