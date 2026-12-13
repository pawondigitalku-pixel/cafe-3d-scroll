import Navbar from "@/components/botolkopiku/Navbar";
import Hero from "@/components/botolkopiku/Hero";
import VariantStory from "@/components/botolkopiku/VariantStory";
import Prices from "@/components/botolkopiku/Prices";
import Gallery from "@/components/botolkopiku/Gallery";
import Contact from "@/components/botolkopiku/Contact";
import BottleStage from "@/components/botolkopiku/BottleStage";
import SmoothScroll from "@/components/botolkopiku/SmoothScroll";
import { getContactSettings } from "@/lib/settings";

// kontak dibaca setiap kali halaman dibuka, supaya perubahan di /pengaturan langsung tampil
export const dynamic = "force-dynamic";

export default async function Home() {
  const contact = await getContactSettings();
  return (
    <>
      <SmoothScroll />
      <BottleStage />
      <Navbar />
      <main>
        <Hero contact={contact} />
        <VariantStory />
        <Prices />
        <Gallery />
        <Contact contact={contact} />
      </main>
    </>
  );
}
