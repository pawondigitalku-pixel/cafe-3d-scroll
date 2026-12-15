import { notFound } from "next/navigation";
import { SurahReader } from "./SurahReader";

export default async function Page({ params }: { params: Promise<{ surah: string }> }) {
  const { surah } = await params;
  const n = Number(surah);
  if (!Number.isInteger(n) || n < 1 || n > 114) notFound();
  return <SurahReader n={n} />;
}
