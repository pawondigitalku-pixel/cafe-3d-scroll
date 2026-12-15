import type { Metadata } from "next";
import { Ramadan } from "./Ramadan";

export const metadata: Metadata = { title: "Ramadan Center" };

export default function Page() {
  return <Ramadan />;
}
