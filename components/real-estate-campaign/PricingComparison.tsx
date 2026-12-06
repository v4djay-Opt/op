"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, Minus } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { COMPARISON_ROWS, PRICING_PACKAGES } from "@/lib/data/real-estate-pricing";

function Cell({ value, featured }: { value: string; featured?: boolean }) {
  if (value === "—") {
    return (
      <span className="inline-flex justify-center text-muted">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  if (value === "Included") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-sm font-medium ${
          featured ? "text-white" : "text-accent"
        }`}
      >
        <Check className="h-4 w-4" />
        Included
      </span>
    );
  }
  return <span className={`text-sm ${featured ? "text-white/85" : "text-text-secondary"}`}>{value}</span>;
}

export function PricingComparison() {
  const [open, setOpen] = useState(false);

  return (
    <FadeIn>
      <div className="mt-12">
        <div className="text-center">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="pricing-comparison"
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white px-6 py-3 text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-white"
          >
            Compare All Features
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="pricing-comparison"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              {/* Horizontally scrollable on mobile; sticky first column */}
              <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-white shadow-card">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border bg-surface-alt">
                      <th className="sticky left-0 bg-surface-alt px-5 py-4 text-sm font-semibold text-text min-w-[180px]">
                        Feature
                      </th>
                      {PRICING_PACKAGES.map((pkg) => (
                        <th
                          key={pkg.id}
                          className={`px-5 py-4 text-sm font-semibold font-display min-w-[150px] ${
                            pkg.featured ? "bg-accent text-white" : "text-text"
                          }`}
                        >
                          {pkg.name}
                          <span
                            className={`block text-xs font-normal mt-0.5 ${
                              pkg.featured ? "text-white/70" : "text-muted"
                            }`}
                          >
                            {pkg.priceLabel}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row, ri) => (
                      <tr
                        key={row.key}
                        className={`border-b border-border-light ${
                          ri % 2 === 1 ? "bg-surface-alt/40" : ""
                        }`}
                      >
                        <td
                          className={`sticky left-0 px-5 py-3.5 text-sm font-medium text-text ${
                            ri % 2 === 1 ? "bg-[#F6F9F4]" : "bg-white"
                          }`}
                        >
                          {row.label}
                        </td>
                        {PRICING_PACKAGES.map((pkg) => (
                          <td
                            key={pkg.id}
                            className={`px-5 py-3.5 ${pkg.featured ? "bg-accent/95" : ""}`}
                          >
                            <Cell value={pkg.comparison[row.key] ?? "—"} featured={pkg.featured} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-center text-xs text-muted md:hidden">
                Scroll horizontally to compare all packages.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeIn>
  );
}
