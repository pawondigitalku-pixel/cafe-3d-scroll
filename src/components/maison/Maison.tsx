"use client";
import dynamic from "next/dynamic";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader";
import Header from "./Header";
import Hero from "./Hero";
import Featured from "./Featured";
import Collection from "./Collection";
import { Composition, IntoTheScent } from "./Scent";
import { Atelier, Lookbook } from "./Gallery";
import { Contact, Footer } from "./Contact";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/**
 * Page order mirrors the brief:
 * preloader → hero (4 extraits) → Miel Noir story → the ten (arc gallery)
 * → into the scent → composition → lookbook → atelier → contact → footer.
 */
export default function Maison() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Featured />
        <Collection />
        <IntoTheScent />
        <Composition />
        <Lookbook />
        <Atelier />
        <Contact />
      </main>
      <Footer />
      <Scene />
      <SmoothScroll />
    </>
  );
}
