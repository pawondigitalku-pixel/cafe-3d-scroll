import Navbar from "@/components/botolkopiku/Navbar";
import Hero from "@/components/botolkopiku/Hero";
import Variants from "@/components/botolkopiku/Variants";
import Prices from "@/components/botolkopiku/Prices";
import Order from "@/components/botolkopiku/Order";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Variants />
        <Prices />
        <Order />
      </main>
    </>
  );
}
