import type { Metadata } from "next";
import { Tasbih } from "./Tasbih";
export const metadata: Metadata = { title: "Tasbih digital" };
export default function Page() {
  return <Tasbih />;
}
