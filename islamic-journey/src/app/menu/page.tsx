import type { Metadata } from "next";
import Link from "next/link";
import { MORE as MORE_LINKS } from "@/lib/nav";
import { PageHeader, Section } from "@/components/ui";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "Lainnya" };

export default function Page() {
  return (
    <div>
      <PageHeader title="Lainnya" />
      <Section>
        <ul className="panel px-2 py-1 divide-y divide-line">
          {[...MORE_LINKS, { href: "/akun", label: "Akun & lisensi", icon: "user" }, { href: "/bantuan", label: "Bantuan", icon: "bell" }].map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="flex items-center gap-4 px-3 min-h-14 rounded-xl hover:bg-paper-2">
                <Icon name={m.icon} className="text-sage" />
                <span className="flex-1 font-medium">{m.label}</span>
                <Icon name="chevron" size={18} />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
