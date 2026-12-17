import type { Metadata } from "next";
import { Kiblat } from "./Kiblat";
export const metadata: Metadata = { title: "Arah kiblat" };
export default function Page() {
  return <Kiblat />;
}
