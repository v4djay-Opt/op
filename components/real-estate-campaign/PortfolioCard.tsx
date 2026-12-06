"use client";

import Image from "next/image";
import { ExternalLink, Eye, Star, FileText } from "lucide-react";
import Link from "next/link";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_TYPE_BADGE,
  type PortfolioProject,
} from "@/lib/data/real-estate-portfolio";
import { trackEvent } from "@/lib/analytics";

interface PortfolioCardProps {
  project: PortfolioProject;
  onPreview: (project: PortfolioProject) => void;
}

function categoryLabel(id: string): string {
  return PORTFOLIO_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function PortfolioCard({ project, onPreview }: PortfolioCardProps) {
  const typeBadge = PORTFOLIO_TYPE_BADGE[project.projectType];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-card transition-all hover:border-accent/20 hover:shadow-card-hover hover:-translate-y-1">
      {/* Browser-style mockup */}
      <div className="relative">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface-alt px-3.5 py-2">
          <span className="h-2 w-2 rounded-full bg-[#e8a8a0]" />
          <span className="h-2 w-2 rounded-full bg-[#e8d48a]" />
          <span className="h-2 w-2 rounded-full bg-[#a8c5a0]" />
          {project.websiteUrl && (
            <span className="ml-2 flex-1 truncate rounded bg-white px-2 py-0.5 text-[10px] text-muted border border-border-light">
              {project.websiteUrl.replace(/^https?:\/\//, "")}
            </span>
          )}
        </div>
        <button
          onClick={() => onPreview(project)}
          className="block w-full cursor-pointer"
          aria-label={`Preview ${project.title} screenshot`}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
            <Image
              src={project.desktopImage}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
            {/* Optional mobile screenshot — floating phone mockup */}
            {project.mobileImage && (
              <div className="absolute bottom-2 right-2 w-[22%] overflow-hidden rounded-lg border-2 border-[#1a3c2e] bg-white shadow-lg">
                <Image
                  src={project.mobileImage}
                  alt={`${project.title} — mobile view`}
                  width={200}
                  height={400}
                  className="w-full h-auto object-cover object-top"
                  loading="lazy"
                />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-[#1a2e1e]/0 opacity-0 transition-all duration-300 group-hover:bg-[#1a2e1e]/30 group-hover:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-text shadow-lg">
                <Eye className="h-3.5 w-3.5" />
                Preview Website
              </span>
            </div>
          </div>
        </button>

        {/* Badges */}
        <div className="absolute left-3 top-11 flex flex-col gap-1.5">
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
              <Star className="h-3 w-3 fill-current" />
              Featured
            </span>
          )}
          {typeBadge && (
            <span className="inline-flex items-center rounded-full bg-white/95 border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-text-secondary shadow-sm">
              {typeBadge}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-accent">
          {categoryLabel(project.category)}
        </span>
        <h3 className="mt-1.5 text-base font-semibold text-text font-display">
          {project.title}
        </h3>
        <p className="mt-1.5 flex-1 text-sm text-text-secondary leading-relaxed">
          {project.description}
        </p>

        {project.caseStudySlug && (
          <Link
            href={`/case-studies/${project.caseStudySlug}`}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            <FileText className="h-3.5 w-3.5" />
            Read Case Study
          </Link>
        )}
        <div className="mt-4 flex items-center gap-3">
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("portfolio_live_website_click", { project: project.slug })
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-accent-hover"
            >
              View Live Website
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            onClick={() => onPreview(project)}
            className={`inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-text transition-colors hover:bg-surface-alt ${
              project.websiteUrl ? "" : "w-full justify-center"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview Website
          </button>
        </div>
      </div>
    </article>
  );
}
