import Link from "next/link";

export interface RelatedLink {
  label: string;
  href: string;
}

export default function RelatedLinks({ title, links }: { title: string; links: RelatedLink[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="font-semibold text-pak">{l.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
