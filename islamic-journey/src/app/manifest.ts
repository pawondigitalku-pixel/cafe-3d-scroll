import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Islamic Journey",
    short_name: "Islamic Journey",
    description: "Al-Qur'an, jadwal salat, kiblat, doa, dzikir, dan catatan ibadah.",
    lang: "id",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#062319",
    theme_color: "#0B3326",
    categories: ["lifestyle", "education", "books"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Al-Qur'an", url: "/quran" },
      { name: "Jadwal salat", url: "/jadwal" },
      { name: "Tasbih", url: "/dzikir/tasbih" },
    ],
  };
}
