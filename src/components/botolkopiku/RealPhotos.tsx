import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { InstagramIcon } from "./Icons";
import { brand, realPhotos } from "@/data/content";

const tilt = ["md:-rotate-2", "md:rotate-1 md:translate-y-8", "md:rotate-2"];

export default function RealPhotos() {
  return (
    <section id="asli" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={realPhotos.eyebrow} title={realPhotos.title} lede={realPhotos.lede} />
          <a
            href={brand.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border-2 border-latte px-5 py-2.5 text-sm font-bold transition-colors hover:bg-latte-soft sm:self-auto"
          >
            <InstagramIcon />
            {brand.instagram.handle}
          </a>
        </div>
      </div>

      {/* Ponsel: geser ke samping. Tablet ke atas: tiga foto berjajar. */}
      <ul className="no-scrollbar mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:px-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-10">
        {realPhotos.photos.map((p, i) => (
          <li key={p.src} className={`w-[78%] shrink-0 snap-center sm:w-[46%] md:w-auto ${tilt[i] ?? ""}`}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-latte-soft shadow-[0_10px_30px_-12px_rgba(74,44,32,0.35)] ring-4 ring-white">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 78vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
