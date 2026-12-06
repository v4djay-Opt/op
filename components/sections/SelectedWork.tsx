"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteProject } from "@/lib/data/portfolio";
import { trackEvent } from "@/lib/analytics";

export function SelectedWork({ projects }: { projects: SiteProject[] }) {
  if (!projects.length) return null;

  return (
    <section className="py-16 lg:py-24 px-4 bg-surface-alt/50">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="SELECTED WORK"
          title={
            <>
              Real Websites, <em className="italic text-accent">Delivered</em>
            </>
          }
          description="A selection of live projects delivered by our team across real estate, interior design, e-commerce and services."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.slice(0, 8).map((project) => (
            <FadeIn key={project.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <a
                  href={project.live ? project.websiteUrl : "/portfolio"}
                  {...(project.live
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onClick={() =>
                    trackEvent("portfolio_live_website_click", {
                      project: project.slug,
                      source: "homepage",
                    })
                  }
                  className="relative block aspect-[16/10] overflow-hidden bg-surface-alt"
                  aria-label={`${project.title} — ${project.industry}`}
                >
                  <Image
                    src={project.desktopImage}
                    alt={project.imageAlt}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-text/40 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {project.live ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-text">
                        Visit Website <ExternalLink className="h-3 w-3" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-text">
                        View Project
                      </span>
                    )}
                  </span>
                </a>
                <div className="flex flex-1 flex-col p-4">
                  <span className="mb-1.5 inline-flex w-fit rounded-full bg-accent-light px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
                    {project.industry}
                  </span>
                  <h3 className="text-sm font-bold text-text font-display leading-snug">
                    {project.title}
                  </h3>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-glow"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
