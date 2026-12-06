"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Eye, ArrowRight, Globe } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { PortfolioPreview } from "@/components/real-estate-campaign/PortfolioPreview";
import {
  PORTFOLIO_SECTION_CATEGORIES,
  type SiteProject,
} from "@/lib/data/portfolio";
import type { PortfolioProject } from "@/lib/data/real-estate-portfolio";
import { trackEvent } from "@/lib/analytics";

const INITIAL_COUNT = 9;

/* Adapter: PortfolioPreview is typed to the campaign PortfolioProject shape. */
function toPreviewProject(p: SiteProject): PortfolioProject {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    category: p.campaignCategory ?? "broker",
    description: p.description,
    websiteUrl: p.live ? p.websiteUrl : "",
    desktopImage: p.desktopImage,
    mobileImage: p.mobileImage,
    imageAlt: p.imageAlt,
    projectType: "team-previous-work",
    attribution: "",
    featured: p.featured,
    visible: true,
    sortOrder: p.sortOrder,
  };
}

export function PortfolioExplorer({ projects }: { projects: SiteProject[] }) {
  const [category, setCategory] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [preview, setPreview] = useState<PortfolioProject | null>(null);

  const activeCategories = useMemo(
    () =>
      PORTFOLIO_SECTION_CATEGORIES.filter(
        (c) => c.id === "all" || projects.some((p) => p.category === c.id)
      ),
    [projects]
  );

  const filtered = useMemo(
    () =>
      category === "all"
        ? projects
        : projects.filter((p) => p.category === category),
    [category, projects]
  );

  const shown = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const handleFilter = (id: string) => {
    setCategory(id);
    setVisibleCount(INITIAL_COUNT);
    trackEvent("portfolio_filter", { category: id });
  };

  const handlePreview = (project: SiteProject) => {
    setPreview(toPreviewProject(project));
    trackEvent("portfolio_preview", { project: project.slug });
  };

  return (
    <>
      {/* Category filters */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {activeCategories.map((c) => {
          const count =
            c.id === "all"
              ? projects.length
              : projects.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => handleFilter(c.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                category === c.id
                  ? "bg-accent text-white shadow-glow"
                  : "bg-white border border-border text-text-secondary hover:border-accent/40 hover:text-text"
              }`}
              aria-pressed={category === c.id}
            >
              {c.label}
              <span className="ml-1.5 text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Project grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <FadeIn key={project.id}>
            <article id={project.slug} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover scroll-mt-24">
              {/* Screenshot */}
              <button
                type="button"
                onClick={() => handlePreview(project)}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-alt text-left cursor-zoom-in"
                aria-label={`Preview ${project.title} screenshot`}
              >
                <Image
                  src={project.desktopImage}
                  alt={project.imageAlt}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-text/0 opacity-0 transition-all duration-300 group-hover:bg-text/30 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-text shadow-lg">
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </span>
                </span>
              </button>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
                    <Globe className="h-3 w-3" />
                    {project.industry}
                  </span>
                  <span className="rounded-full bg-surface-alt px-3 py-1 text-[11px] font-medium text-muted">
                    Team&rsquo;s Previous Work
                  </span>
                </div>
                <h3 className="text-lg font-bold text-text font-display leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
                  {project.description}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  {project.live && project.websiteUrl ? (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("portfolio_live_website_click", {
                          project: project.slug,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-accent-hover"
                    >
                      Visit Live Website
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-alt px-4 py-2 text-xs font-medium text-muted">
                      Website offline
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handlePreview(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-text-secondary transition-all hover:border-accent hover:text-accent"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>

      {/* Load more */}
      {hasMore && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setVisibleCount((c) => c + 9)}
            className="inline-flex items-center gap-2 rounded-full border border-accent px-7 py-3 text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-white"
          >
            Load More Projects
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Related service link */}
      <p className="mt-12 text-center text-sm text-muted">
        These projects were delivered by our team under a previous studio
        brand. See what we build today on our{" "}
        <Link
          href="/services/web-design-development"
          className="font-semibold text-accent underline-offset-4 hover:underline"
        >
          website development service
        </Link>{" "}
        page.
      </p>

      <PortfolioPreview project={preview} onClose={() => setPreview(null)} />
    </>
  );
}
