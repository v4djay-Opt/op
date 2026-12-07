import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCaseStudyBySlug, publishedCaseStudies } from "@/lib/data/case-studies";
import { cmsMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FadeIn } from "@/components/ui/FadeIn";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function generateStaticParams() {
  return publishedCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return { title: "Not Found" };

  const headline = [cs.result, cs.metric].filter(Boolean).join(" ");
  return cmsMetadata({
    path: `/case-studies/${cs.slug}`,
    title: headline ? `${cs.client} Case Study — ${headline}` : `${cs.client} Case Study`,
    description: cs.description || `How Optimax Studio helped ${cs.client}${headline ? ` achieve ${headline}` : ""}.`,
    seo: cs.seo,
    image: cs.image,
    article: { publishedTime: cs.publishedAt, modifiedTime: cs.modifiedAt },
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = publishedCaseStudies;
  const cs = all.find((c) => c.slug === slug);
  if (!cs) notFound();

  const related = all.filter((c) => c.slug !== slug).slice(0, 2);
  const canonicalUrl = `${SITE_URL}/case-studies/${cs.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: cs.result
          ? `${cs.client} Case Study — ${cs.result} ${cs.metric}`
          : cs.title || `${cs.client} Case Study`,
        author: { "@type": "Organization", name: "Optimax Studio" },
        publisher: {
          "@type": "Organization",
          name: "Optimax Studio",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/images/logo.png`,
          },
        },
        datePublished: cs.publishedAt,
        dateModified: cs.modifiedAt,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Case Studies",
            item: `${SITE_URL}/case-studies`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: cs.client,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      {/* SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ── HERO ── */}
      <section className="relative min-h-[520px] flex flex-col justify-center pt-20 pb-10 px-4 overflow-hidden" style={{ background: "#1a4a3a" }}>
        <div className="absolute -top-24 -left-24 h-[500px] w-[500px] blob-1 pointer-events-none animate-blob-float" style={{ background: "rgba(255,255,255,0.04)" }} />
        <div className="absolute -bottom-16 -right-16 h-[350px] w-[350px] blob-2 pointer-events-none animate-blob-float-delayed" style={{ background: "rgba(255,255,255,0.03)" }} />
        <div className="absolute top-10 right-1/3 h-[180px] w-[180px] rounded-full pointer-events-none animate-blob-float" style={{ background: "rgba(255,255,255,0.025)", animationDelay: "1.5s" }} />
        <div className="relative z-10 mx-auto max-w-4xl">
          <FadeIn>
            <div className="flex flex-wrap items-center justify-between gap-y-2 mb-4">
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                {cs.industry}
              </span>
              <span className="text-xs text-white/50">
                Published: {formatDate(cs.publishedAt)}
              </span>
            </div>
            <h1 className="text-[clamp(2rem,4.5vw,3.2rem)] font-bold text-white font-display leading-[1.15]">
              {cs.client} Case Study
            </h1>
            <p className="mt-4 text-base font-normal text-white/75 max-w-[580px] leading-relaxed">
              {cs.result
                ? `How we achieved ${cs.result.toLowerCase()} ${cs.metric?.toLowerCase() ?? ""} in ${cs.heroMetrics?.[0]?.value || "record time"}.`
                : cs.description}
            </p>
            {cs.attribution && (
              <span className="mt-4 inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
                Team&rsquo;s Previous Work
              </span>
            )}

            {/* Metric row — shown only when verifiable metrics exist */}
            {(cs.result || (cs.heroMetrics && cs.heroMetrics.length > 0)) && (
            <div className="mt-6 flex flex-wrap items-center gap-4 md:gap-6">
              {cs.result && (
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-white/70" />
                  <span className="text-xl font-bold text-white font-display">
                    {cs.result}
                  </span>
                  <span className="text-sm text-white/60">{cs.metric}</span>
                </div>
              )}
              {cs.heroMetrics?.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center gap-2 border-l border-white/20 pl-4 md:pl-6"
                >
                  <span className="text-xl font-bold text-white font-display">
                    {m.value}
                  </span>
                  <span className="text-sm text-white/60">{m.label}</span>
                </div>
              ))}
            </div>
            )}

            {/* Live website link */}
            {cs.websiteUrl && (
              <a
                href={cs.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1a4a3a] transition-all hover:bg-white/90"
              >
                Visit Live Website
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </FadeIn>
        </div>
      </section>

      {/* ── BREADCRUMB BAR ── */}
      <div className="border-b border-border bg-[#235142] px-4 py-3">
        <div className="mx-auto w-full max-w-6xl">
          <Breadcrumbs
            light
            className="!mb-0"
            items={[
              { label: "Case Studies", href: "/case-studies" },
              { label: cs.client },
            ]}
          />
        </div>
      </div>

      {/* Featured image */}
      <section className="inner-page px-4 mt-12 md:mt-16 mb-10">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <div className="relative aspect-[21/9] rounded-2xl overflow-hidden border border-border shadow-card">
              {cs.image ? (
                <Image
                  src={cs.image}
                  alt={cs.client}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-navy-800 to-navy-900">
                  <span className="text-8xl font-bold text-white/10 font-display absolute">
                    {cs.client?.charAt(0) ?? ""}
                  </span>
                  <div className="relative z-10 text-center">
                    <div className="text-5xl font-bold text-accent font-display">
                      {cs.result}
                    </div>
                    <div className="text-lg text-text mt-1">{cs.metric}</div>
                  </div>
                </div>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── BODY (two-column) ── */}
      <section className="inner-page pb-24 lg:pb-32 px-4">
        <div className="mx-auto max-w-6xl flex flex-col lg:flex-row gap-12">

          {/* LEFT — Main content (70%) */}
          <div className="lg:w-[70%]">
            <FadeIn>
              <p className="text-lg text-muted leading-relaxed mb-10">
                {cs.description}
              </p>
            </FadeIn>

            {/* Project Overview */}
            {cs.overviewHtml && (
              <FadeIn className="mb-12">
                <h2 className="text-2xl font-bold text-text font-display mb-4">
                  Project Overview
                </h2>
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: cs.overviewHtml }}
                />
              </FadeIn>
            )}

            {/* The Challenge */}
            {cs.challengeHtml && (
              <FadeIn className="mb-12">
                <h2 className="text-2xl font-bold text-text font-display mb-4">
                  The Challenge
                </h2>
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: cs.challengeHtml }}
                />
              </FadeIn>
            )}

            {/* Our Approach */}
            {cs.approachSteps && cs.approachSteps.length > 0 && (
              <FadeIn className="mb-12">
                <h2 className="text-2xl font-bold text-text font-display mb-6">
                  Our Approach
                </h2>
                <ol className="space-y-5">
                  {cs.approachSteps.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-sm font-bold">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-text">
                          {step.title}
                        </p>
                        <p className="text-sm text-muted leading-relaxed mt-0.5">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </FadeIn>
            )}

            {/* The Results */}
            {cs.results && cs.results.length > 0 && (
              <FadeIn className="mb-12">
                <h2 className="text-2xl font-bold text-text font-display mb-6">
                  What Was Delivered
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {cs.results.map((r) => (
                    <div
                      key={r.label}
                      className="flex flex-col rounded-xl border border-border bg-white p-5 shadow-card"
                    >
                      <span className="text-2xl font-bold text-accent font-display">
                        {r.value}
                      </span>
                      <span className="text-sm font-medium text-text mt-1">
                        {r.label}
                      </span>
                      <span className="text-xs text-muted mt-2 leading-relaxed">
                        {r.description}
                      </span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            )}

            {/* Key Website Features */}
            {cs.keyFeatures && cs.keyFeatures.length > 0 && (
              <FadeIn className="mb-12">
                <h2 className="text-2xl font-bold text-text font-display mb-6">
                  Key Website Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cs.keyFeatures.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 rounded-xl border border-border bg-white p-4 text-sm text-text-secondary"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px] font-bold">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            )}

            {/* Technology + Deliverables */}
            {(cs.techStack?.length || cs.deliverables?.length) && (
              <FadeIn className="mb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cs.techStack && cs.techStack.length > 0 && (
                    <div className="rounded-xl border border-border bg-white p-6 shadow-card">
                      <h2 className="text-lg font-bold text-text font-display mb-4">
                        Technology Stack
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {cs.techStack.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-accent-light px-3 py-1.5 text-xs font-semibold text-accent"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {cs.deliverables && cs.deliverables.length > 0 && (
                    <div className="rounded-xl border border-border bg-white p-6 shadow-card">
                      <h2 className="text-lg font-bold text-text font-display mb-4">
                        Deliverables
                      </h2>
                      <ul className="space-y-2">
                        {cs.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span className="text-accent">•</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </FadeIn>
            )}

            {/* Desktop + Mobile previews */}
            {(cs.image || cs.mobileImage) && (
              <FadeIn className="mb-12">
                <h2 className="text-2xl font-bold text-text font-display mb-6">
                  Website Preview
                </h2>
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  {cs.image && (
                    <div className="relative w-full sm:flex-1 aspect-[16/10] rounded-xl overflow-hidden border border-border shadow-card">
                      <Image
                        src={cs.image}
                        alt={cs.imageAlt || `${cs.client} desktop screenshot`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  {cs.mobileImage && (
                    <div className="relative w-40 shrink-0 aspect-[390/844] rounded-2xl overflow-hidden border border-border shadow-card mx-auto sm:mx-0">
                      <Image
                        src={cs.mobileImage}
                        alt={`${cs.client} mobile screenshot`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                </div>
              </FadeIn>
            )}

            {/* What the Client Said */}
            {cs.testimonial && (
              <FadeIn className="mb-12">
                <h2 className="text-2xl font-bold text-text font-display mb-6">
                  What the Client Said
                </h2>
                <blockquote className="rounded-xl border-l-4 border-accent bg-navy-800/40 p-6">
                  <p className="text-base italic text-muted leading-relaxed">
                    &ldquo;{cs.testimonial.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-sm text-muted">
                    <span className="font-semibold text-text">
                      {cs.testimonial.name}
                    </span>
                    <span className="mx-2">·</span>
                    <span>{cs.testimonial.role}</span>
                    <span className="mx-2">·</span>
                    <span>{cs.testimonial.company}</span>
                  </footer>
                </blockquote>
              </FadeIn>
            )}

            {/* More Case Studies */}
            {related.length > 0 && (
              <FadeIn className="mt-16">
                <h2 className="text-2xl font-bold text-text font-display mb-6">
                  More Case Studies
                </h2>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/case-studies/${r.slug}`}
                      className="group flex items-start gap-4 rounded-xl border border-border bg-white p-4 transition-all hover:border-accent/20 hover:shadow-lg"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#d4e4d4] to-[#b8d4b8]">
                        <span className="text-xl font-bold text-white/60 font-display">
                          {r.client?.charAt(0) ?? ""}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-lg font-bold text-accent font-display">{r.result}</span>
                          <span className="text-xs text-muted">{r.metric}</span>
                        </div>
                        <h3 className="text-base font-semibold text-text group-hover:text-accent transition-colors leading-snug">
                          {r.client}
                        </h3>
                        <p className="text-sm text-muted mt-0.5 line-clamp-1">{r.description}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-accent opacity-0 transition-opacity group-hover:opacity-100 shrink-0 self-center ml-2" />
                    </Link>
                  ))}
                </div>
              </FadeIn>
            )}

            <BottomCTA
              title={`Want similar results for your ${cs.industry?.toLowerCase() ?? ""} business?`}
              subtitle="Book a free strategy call and let us show you exactly how we can help."
            />
          </div>

          {/* RIGHT — Sticky Sidebar (30%) */}
          <aside className="lg:w-[30%]">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* CTA card */}
              <FadeIn>
                <div className="rounded-2xl border border-border bg-white p-6 shadow-card text-center">
                  <h3 className="text-lg font-bold text-text font-display mb-2">
                    Want similar results?
                  </h3>
                  <p className="text-sm text-muted mb-5 leading-relaxed">
                    Book a free strategy call and let us show you exactly how we can help your business grow.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-glow"
                  >
                    Book Free Call
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>

              {/* Key metrics */}
              {cs.results && cs.results.length > 0 && (
                <FadeIn>
                  <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-text mb-4 font-display">
                      Delivered
                    </h3>
                    <div className="space-y-3">
                      {cs.results.slice(0, 3).map((r) => (
                        <div key={r.label} className="flex items-center justify-between">
                          <span className="text-xs text-muted">{r.label}</span>
                          <span className="text-sm font-bold text-accent font-display">{r.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              )}

              {/* Project details */}
              <FadeIn>
                <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-text mb-4 font-display">
                    Project Details
                  </h3>
                  <dl className="space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-muted">Industry</dt>
                      <dd className="text-right">
                        <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                          {cs.industry}
                        </span>
                      </dd>
                    </div>
                    {cs.city && (
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted">Location</dt>
                        <dd className="text-right font-medium text-text">{cs.city}</dd>
                      </div>
                    )}
                    {cs.websiteUrl && (
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted">Website</dt>
                        <dd className="text-right">
                          <a
                            href={cs.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-accent hover:underline"
                          >
                            {cs.websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                          </a>
                        </dd>
                      </div>
                    )}
                    {cs.techStack && cs.techStack.length > 0 && (
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted shrink-0 pt-1">Technology</dt>
                        <dd className="flex flex-wrap justify-end gap-1.5">
                          {cs.techStack.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-accent-light px-2.5 py-1 text-[11px] font-semibold text-accent"
                            >
                              {t}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                    {cs.duration && (
                      <div className="flex items-start justify-between gap-3">
                        <dt className="text-muted">Duration</dt>
                        <dd className="text-right font-medium text-text">{cs.duration}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </FadeIn>

              {/* Related service link */}
              {cs.relatedService && (
                <FadeIn>
                  <Link
                    href={cs.relatedService.href}
                    className="block rounded-2xl border border-border bg-white p-6 shadow-card text-center transition-all hover:border-accent/30 hover:shadow-lg"
                  >
                    <span className="text-xs uppercase tracking-wider text-muted">Relevant service</span>
                    <span className="mt-1 block text-sm font-semibold text-accent">
                      {cs.relatedService.label} →
                    </span>
                  </Link>
                </FadeIn>
              )}

              {/* Portfolio cross-link */}
              {cs.portfolioSlug && (
                <FadeIn>
                  <Link
                    href={`/portfolio#${cs.portfolioSlug}`}
                    className="block rounded-2xl border border-border bg-white p-6 shadow-card text-center transition-all hover:border-accent/30 hover:shadow-lg"
                  >
                    <span className="text-sm font-semibold text-accent">
                      View this project in the portfolio →
                    </span>
                  </Link>
                </FadeIn>
              )}
            </div>
          </aside>

        </div>
      </section>
    </>
  );
}
