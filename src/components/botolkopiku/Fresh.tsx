import FreshVideo from "./FreshVideo";
import SectionHeading from "./SectionHeading";
import { fresh, variants } from "@/data/content";

const dots = ["#E07A2E", "#5E8A2E", "#C8202A"];

export default function Fresh() {
  return (
    <section id="fresh" className="bg-latte-soft py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="relative aspect-video overflow-hidden rounded-[1.75rem] bg-latte lg:col-span-7 lg:rounded-[2rem]">
          <FreshVideo {...fresh.video} />
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-cocoa">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#C8202A]" />
            Batch hari ini
          </span>
        </div>

        <div className="lg:col-span-5">
          <SectionHeading eyebrow={fresh.eyebrow} title={fresh.title} lede={fresh.lede} />
          <ol className="mt-8 space-y-3">
            {fresh.points.map((p, i) => (
              <li key={p.title} className="flex items-start gap-4 rounded-2xl bg-white p-4">
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-full font-display text-lg font-semibold text-white"
                  style={{ background: dots[i] ?? variants[0].accent }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">{p.title}</p>
                  <p className="text-sm leading-relaxed text-cocoa-soft">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
