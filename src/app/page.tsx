import Navbar from "@/components/botolkopiku/Navbar";
import Hero from "@/components/botolkopiku/Hero";
import Variants from "@/components/botolkopiku/Variants";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Variants />
      </main>
    </>
  );
}
