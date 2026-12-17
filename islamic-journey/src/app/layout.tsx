import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Scheherazade_New } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { AppShell } from "@/components/AppShell";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const scheherazade = Scheherazade_New({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-scheherazade", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Islamic Journey", template: "%s · Islamic Journey" },
  description: "Al-Qur'an, jadwal salat, kiblat, doa, dzikir, dan catatan ibadah dalam satu aplikasi.",
  applicationName: "Islamic Journey",
  appleWebApp: { capable: true, title: "Islamic Journey", statusBarStyle: "black-translucent" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0B3326",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Tema dipasang sebelum hidrasi agar tidak berkedip.
const themeScript = `try{var s=JSON.parse(localStorage.getItem('ij:data:v1')||'{}').settings||{};var t=s.theme||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';if(s.arabicSize)document.documentElement.style.setProperty('--arabic-size',s.arabicSize+'px')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${scheherazade.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}
