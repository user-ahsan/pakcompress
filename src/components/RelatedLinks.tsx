"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { TranslatedLabel } from "@/components/Translated";

export interface RelatedLink {
  label: string;
  href: string;
}

const TITLE_KEYS: Record<string, string> = {
  "Related guides and tools": "relatedGuidesTools",
  "Related tools and guides": "relatedToolsGuides"
};

export default function RelatedLinks({ title, links }: { title: string; links: RelatedLink[] }) {
  const { t } = useLanguage();
  const titleKey = TITLE_KEYS[title];
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">{titleKey ? t(titleKey) : title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="font-semibold text-pak"><TranslatedLabel text={l.label} /></Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
