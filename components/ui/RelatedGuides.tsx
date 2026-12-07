import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedLink {
  href: string;
  label: string;
}

export function RelatedGuides({
  links,
  title = "Related Reading",
}: {
  links: RelatedLink[];
  title?: string;
}) {
  if (!links.length) return null;
  return (
    <section className="mb-16" aria-label={title}>
      <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-6">
        {title}
      </h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-white p-4 text-sm font-medium text-text transition-all hover:border-accent/30 hover:shadow-card"
            >
              <span className="transition-colors group-hover:text-accent">
                {l.label}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
