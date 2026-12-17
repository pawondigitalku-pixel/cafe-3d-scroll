import type { Metadata } from "next";
import { Tracker } from "./Tracker";

export const metadata: Metadata = { title: "Ibadah tracker" };

export default function Page() {
  return <Tracker />;
}
