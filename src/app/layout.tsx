import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { brand, hero } from "@/data/content";


export const metadata: Metadata = {
  title: `${brand.name} — Kopi & minuman susu botolan`,
  description: brand.tagline,
  openGraph: { images: [hero.ogImage] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
