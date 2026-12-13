import {
  benefits,
  formatRupiah,
  orderNote,
  priceSection,
  sizes,
  variantSection,
  variants,
} from "@/data/content";

const groups = (["coffee", "non-coffee"] as const).map((category) => ({
  category,
  label: variantSection.categories[category],
  items: variants.filter((v) => v.category === category),
}));

const sizeLabel = (size: string) => (size === priceSection.poSize ? `${size}*` : size);
const isHighlight = (size: string) => size === priceSection.highlightSize;

export default function Prices() {
  return (
    <section id="harga" aria-labelledby="harga-title" className="scroll-mt-6 bg-cream-card/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa/75 sm:text-sm">{priceSection.eyebrow}</p>
          <h2
            id="harga-title"
            className="mt-3 text-balance font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl"
          >
            {priceSection.title}
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-cocoa/75 sm:text-lg">{priceSection.lede}</p>
        </div>

        {/* Desktop & tablet: tabel */}
        <div className="mt-10 hidden overflow-hidden rounded-[1.75rem] bg-white shadow-[0_14px_30px_-22px_rgba(74,44,32,0.45)] md:block sm:mt-14">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-cream">
                <th scope="col" className="px-6 py-5 font-display text-lg font-semibold">
                  {priceSection.variantColumn}
                </th>
                {sizes.map((size) => (
                  <th
                    key={size}
                    scope="col"
                    className={`w-[17%] px-6 py-5 text-right font-display text-lg font-semibold ${isHighlight(size) ? "bg-cream" : ""}`}
                  >
                    {sizeLabel(size)}
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((g) => (
              <tbody key={g.category}>
                <tr>
                  <th
                    scope="colgroup"
                    colSpan={2}
                    className="px-6 pb-2 pt-6 text-xs font-bold uppercase tracking-[0.16em] text-cocoa/75"
                  >
                    {g.label}
                  </th>
                  {/* sel kosong agar sorotan kolom tidak terputus */}
                  {sizes.slice(1).map((size) => (
                    <td key={size} aria-hidden="true" className={isHighlight(size) ? "bg-cream" : ""} />
                  ))}
                </tr>
                {g.items.map((v) => (
                  <tr key={v.id} className="border-b border-cream last:border-b-0">
                    <th scope="row" className="px-6 py-4 font-semibold">
                      <span className="flex items-center gap-3">
                        <span aria-hidden="true" className="size-3 shrink-0 rounded-full" style={{ background: v.accent }} />
                        {v.name}
                      </span>
                    </th>
                    {sizes.map((size, i) => (
                      <td
                        key={size}
                        className={`px-6 py-4 text-right tabular-nums ${isHighlight(size) ? "bg-cream font-bold" : "text-cocoa/80"}`}
                      >
                        {formatRupiah(v.prices[i])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        {/* Ponsel: kartu per varian */}
        <div className="mt-10 space-y-8 md:hidden">
          {groups.map((g) => (
            <div key={g.category}>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-cocoa/75">{g.label}</h3>
              <ul className="mt-3 space-y-3">
                {g.items.map((v) => (
                  <li key={v.id} className="rounded-[1.25rem] bg-white p-4 shadow-[0_10px_24px_-20px_rgba(74,44,32,0.45)]">
                    <p className="flex items-center gap-2.5 font-semibold">
                      <span aria-hidden="true" className="size-3 shrink-0 rounded-full" style={{ background: v.accent }} />
                      {v.name}
                    </p>
                    <dl className="mt-3 grid grid-cols-3 gap-2">
                      {sizes.map((size, i) => (
                        <div
                          key={size}
                          className={`rounded-xl px-2 py-2 text-center ${isHighlight(size) ? "bg-cocoa text-cream" : "bg-cream"}`}
                        >
                          <dt className={`text-[11px] font-semibold ${isHighlight(size) ? "text-cream/75" : "text-cocoa/75"}`}>
                            {sizeLabel(size)}
                          </dt>
                          <dd className="mt-0.5 text-sm font-bold tabular-nums">{formatRupiah(v.prices[i])}</dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm text-cocoa/75">* {orderNote}</p>

        <ul className="mt-10 flex flex-wrap gap-2 sm:grid sm:grid-cols-4 sm:gap-3">
          {benefits.map((b) => (
            <li
              key={b}
              className="flex items-center gap-2 rounded-full border-2 border-cocoa/10 bg-white/50 py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold sm:gap-2.5 sm:rounded-2xl sm:py-3 sm:pl-3 sm:pr-4 sm:text-sm"
            >
              <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-cocoa text-[10px] text-cream sm:size-6 sm:text-xs">
                ✓
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
