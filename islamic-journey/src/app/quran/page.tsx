import type { Metadata } from "next";
import { QuranIndex } from "./QuranIndex";
export const metadata: Metadata = { title: "Al-Qur'an" };
export default function Page() {
  return <QuranIndex />;
}
