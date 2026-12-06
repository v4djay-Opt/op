"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioCard } from "./PortfolioCard";
import { PortfolioPreview } from "./PortfolioPreview";
import {
  PORTFOLIO_CATEGORIES,
  getVisiblePortfolio,
  type PortfolioProject,
} from "@/lib/data/real-estate-portfolio";
import { trackEvent } from "@/lib/analytics";

const INITIAL_COUNT = 6;
const LOAD_MORE_COUNT = 6;

export function PortfolioSection() {
  const projects = getVisiblePortfolio();
  const [category, setCategory] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [preview, setPreview] = useState<PortfolioProject | null>(null);
  const viewedRef = useRef(false);

  /* portfolio_view — once, when the section scrolls into view */
  useEffect(() => {
    if (viewedRef.current || !projects.length) return;
    const el = document.getElementById("portfolio");
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !viewedRef.current) {
          viewedRef.current = true;
          trackEvent("portfolio_view");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [projects.length]);

  const filtered =
    category === "all" ? projects : projects.filter((p) => p.category === category);
  const shown = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;
  const hasProjects = projects.length > 0;

  const handleFilter = (id: string) => {
    setCategory(id);
    setVisibleCount(INITIAL_COUNT);
    trackEvent("portfolio_filter", { category: id });
  };

  const handlePreview = (project: PortfolioProject) => {
    setPreview(project);
    trackEvent("portfolio_preview", { project: project.slug });
  };

  /* Render nothing when no projects are configured as visible. */
  if (!hasProjects) return null;

  /* Categories that actually have projects (plus "all"). */
  const activeCategories = PORTFOLIO_CATEGORIES.filter(
    (c) => c.id === "all" || projects.some((p) => p.category === c.id)
  );

  return (
    <section id="portfolio" className="scroll-mt-24 py-12 lg:py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="OUR PORTFOLIO"
          title={
            <>
              Explore Our <em className="italic text-accent">Real Estate Website Designs</em>
            </>
          }
          description="Explore professional digital experiences designed for real estate businesses, from individual brokers to established property developers."
        />

        {/* Category filter */}
        <FadeIn>
          <div
            className="mb-8 flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label="Filter portfolio by category"
          >
            {activeCategories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={category === c.id}
                onClick={() => handleFilter(c.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                  category === c.id
                    ? "bg-accent text-white shadow-md"
                    : "border border-border bg-white text-text-secondary hover:border-accent/30 hover:text-text"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {shown.map((project, i) => (
            <FadeIn key={project.id} delay={(i % 3) * 0.08}>
              <PortfolioCard project={project} onPreview={handlePreview} />
            </FadeIn>
          ))}
        </div>

        {/* Load more */}
        {hasMore && (
          <FadeIn>
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisibleCount((c) => c + LOAD_MORE_COUNT)}
                className="inline-flex items-center justify-center rounded-full border border-accent/30 bg-white px-8 py-3 text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-white"
              >
                Load More Projects
              </button>
            </div>
          </FadeIn>
        )}
      </div>

      <PortfolioPreview project={preview} onClose={() => setPreview(null)} />
    </section>
  );
}
