import fs from "node:fs";
import path from "node:path";
import Preloader from "@/components/botolkopiku/Preloader";
import Navbar from "@/components/botolkopiku/Navbar";
import Hero from "@/components/botolkopiku/Hero";
import Spotlight from "@/components/botolkopiku/Spotlight";
import Racikan from "@/components/botolkopiku/Racikan";
import Koleksi from "@/components/botolkopiku/Koleksi";
import Prices from "@/components/botolkopiku/Prices";
import Dapur from "@/components/botolkopiku/Dapur";
import Contact from "@/components/botolkopiku/Contact";
import BottleStage from "@/components/botolkopiku/BottleStage";
import SmoothScroll from "@/components/botolkopiku/SmoothScroll";
import { BkProvider } from "@/components/botolkopiku/store";
import { variants } from "@/data/content";
import { getContactSettings } from "@/lib/settings";

// kontak dibaca setiap kali halaman dibuka, supaya perubahan di /pengaturan langsung tampil
export const dynamic = "force-dynamic";

export default async function Home() {
  const contact = await getContactSettings();
  // foto botol per varian dipakai otomatis begitu filenya ditaruh di public/
  const photos = Object.fromEntries(variants.map((v) => [v.id, fs.existsSync(path.join(process.cwd(), "public", v.image))]));
  return (
    <BkProvider contact={contact} photos={photos}>
      <Preloader />
      <SmoothScroll />
      <BottleStage />
      <Navbar />
      <main>
        <Hero />
        <Spotlight />
        <Racikan />
        <Koleksi />
        <Prices />
        <Dapur />
        <Contact contact={contact} />
      </main>
    </BkProvider>
  );
}
