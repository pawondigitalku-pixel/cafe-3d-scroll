import Logo from "./Logo";
import { InstagramIcon } from "./Icons";
import { brand, footer, nav, variants } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-cocoa/10">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-cocoa-soft">{footer.note}</p>
            <div aria-hidden="true" className="mt-4 flex gap-1.5">
              {variants.map((v) => (
                <span key={v.id} className="size-3 rounded-full" style={{ background: v.accent }} />
              ))}
            </div>
          </div>
          <nav aria-label="Navigasi footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm font-semibold text-cocoa-soft sm:flex sm:gap-6">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-cocoa">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={brand.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start text-sm font-bold"
          >
            <InstagramIcon /> {brand.instagram.handle}
          </a>
        </div>
        <p className="mt-10 text-xs text-cocoa-soft">{footer.copyright}</p>
      </div>
    </footer>
  );
}
