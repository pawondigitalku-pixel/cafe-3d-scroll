/** Tata letak halaman teks panjang (bantuan, ketentuan, privasi). */
export function Prose({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <article className="px-5 pt-8 max-w-2xl mx-auto w-full">
      <h1 className="text-[1.75rem] font-semibold tracking-tight">{title}</h1>
      {updated && <p className="text-sm text-ink-2 mt-1">Terakhir diperbarui {updated}</p>}
      <div className="mt-6 space-y-4 leading-relaxed [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:pt-4 [&_h2]:scroll-mt-6 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </article>
  );
}

export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "";
export const STORE_URL = process.env.NEXT_PUBLIC_STORE_URL || "";
