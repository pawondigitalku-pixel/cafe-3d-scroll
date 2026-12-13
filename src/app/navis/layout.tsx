import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";

export const metadata: Metadata = {
  title: "NAVIS — Luxury Cruises",
  description: "Precision engineering, global maritime standards. Building the future of the seas.",
};

/** The previous NAVIS concept, kept intact at /navis with its own fonts. */
export default function NavisLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="navis-root"
      style={
        {
          "--font-sans": "'Inter', system-ui, -apple-system, sans-serif",
          "--font-serif": "'Playfair Display', Georgia, serif",
          "--color-ivory": "#f0f4ff",
        } as CSSProperties
      }
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;1,700&display=swap"
        precedence="default"
      />
      <div className="grain-overlay" aria-hidden="true" />
      {children}
    </div>
  );
}
