import type { Metadata, Viewport } from "next";
import { Anton, Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-anton", display: "swap" });
const bodoni = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "VESPÈRE — Maison d'Extraits",
  description: "Ten extraits distilled from resin, smoke & skin. Real-time 3D bottles, composed in Uzès.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5e1824",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${bodoni.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
