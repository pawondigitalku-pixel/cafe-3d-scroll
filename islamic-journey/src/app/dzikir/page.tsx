import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/ui";
import { DZIKIR } from "@/content/dzikir";
import { publicKategori } from "@/content/policy";
import { Icon } from "@/components/Icon";
import { DzikirHistory } from "./DzikirHistory";

export const metadata: Metadata = { title: "Dzikir & tasbih" };

export default function Page() {
  return (
    <div>
      <PageHeader title="Dzikir & tasbih" />
      <Section className="space-y-2">
        {DZIKIR.map(publicKategori).map((k) => (
          <Link key={k.id} href={`/dzikir/${k.id}`} className="panel flex items-center gap-4 px-5 py-4 hover:bg-paper-2">
            <Icon name="beads" className="text-sage" />
            <span className="flex-1">
              <span className="block font-semibold">{k.title}</span>
              <span className="block text-sm text-ink-2">{k.hidden ? `${k.hidden} bacaan menunggu verifikasi` : `${k.items.length} bacaan`}</span>
            </span>
            <Icon name="chevron" size={18} />
          </Link>
        ))}
        <Link href="/dzikir/tasbih" className="flex items-center gap-4 rounded-2xl bg-emerald text-on-dark px-5 py-4 hover:bg-emerald-deep">
          <Icon name="beads" className="text-brass" />
          <span className="flex-1">
            <span className="block font-semibold">Tasbih digital</span>
            <span className="block text-sm text-on-dark-2">Hitung dzikir dengan target</span>
          </span>
          <Icon name="chevron" size={18} />
        </Link>
      </Section>
      <Section className="pt-8">
        <DzikirHistory />
      </Section>
    </div>
  );
}
