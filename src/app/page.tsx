import Navbar from "@/components/botolkopiku/Navbar";
import Hero from "@/components/botolkopiku/Hero";
import Variants from "@/components/botolkopiku/Variants";
import Fresh from "@/components/botolkopiku/Fresh";
import RealPhotos from "@/components/botolkopiku/RealPhotos";
import Order from "@/components/botolkopiku/Order";
import Footer from "@/components/botolkopiku/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Variants />
        <Fresh />
        <RealPhotos />
        <Order />
      </main>
      <Footer />
    </>
  );
}
