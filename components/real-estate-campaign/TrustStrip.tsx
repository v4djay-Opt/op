"use client";

import { TRUST_ITEMS } from "@/lib/data/real-estate-content";
import { FadeIn } from "@/components/ui/FadeIn";

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface px-4 py-6">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {TRUST_ITEMS.map((item) => (
              <li key={item.label} className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <item.icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm font-semibold text-text">{item.label}</span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
