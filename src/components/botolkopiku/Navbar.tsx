import { brand, nav } from "@/data/content";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cocoa/10 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 sm:h-16 sm:px-8">
        {/* Logo menyusul: ganti teks ini dengan <Image> saat file logo tersedia */}
        <a href="#" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          {brand.name}
        </a>
        <nav aria-label="Navigasi utama">
          <ul className="flex items-center gap-4 text-[13px] font-semibold min-[380px]:gap-5 min-[380px]:text-sm sm:gap-8">
            {nav.map((item) => (
              <li key={item.href} className={item.href === "#galeri" ? "hidden min-[430px]:block" : undefined}>
                <a href={item.href} className="text-cocoa/70 transition-colors hover:text-cocoa">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
