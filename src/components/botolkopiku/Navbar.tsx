import Logo from "./Logo";
import { nav, whatsappLink } from "@/data/content";

export default function Navbar() {
  const orderHref = whatsappLink() ?? "#pesan";
  return (
    <header className="sticky top-0 z-40 border-b border-cocoa/5 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" aria-label="BotolKopiku, ke atas">
          <Logo />
        </a>
        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-semibold text-cocoa-soft">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-cocoa">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={orderHref}
          {...(orderHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="rounded-full bg-cocoa px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          Pesan
        </a>
      </div>
    </header>
  );
}
