import type { Seo } from "@/lib/seo";

/*
 * Case studies — managed manually in code.
 *
 * To publish a case study:
 *   1. Copy the example object below into `caseStudies` (array order =
 *      display order).
 *   2. Put the featured image in `public/images/case-studies/` and reference
 *      it as `/images/case-studies/<file>.jpg`.
 *   3. Commit → push → redeploy.
 *
 * Only use client names/testimonials with written approval — an anonymised
 * `client` label (e.g. "Gurgaon real-estate developer") is fine otherwise.
 * Keep an entry hidden with `draft: true`.
 *
 * Example:
 * {
 *   slug: "gurgaon-real-estate-lead-gen",
 *   title: "Gurgaon Real Estate Developer — Lead Generation System",
 *   client: "Gurgaon real-estate developer",
 *   industry: "Real Estate",
 *   city: "Gurgaon",
 *   result: "3x",
 *   metric: "More qualified leads",
 *   description: "How a custom CRM and landing pages tripled lead quality.",
 *   challengeHtml: "<p>The client relied on manual follow-ups…</p>",
 *   publishedAt: "2026-01-15",
 *   heroMetrics: [
 *     { value: "6 weeks", label: "To launch" },
 *   ],
 *   approachSteps: [
 *     { title: "Audit", description: "Mapped the existing lead flow." },
 *   ],
 *   results: [
 *     { value: "3x", label: "Qualified leads", description: "Within 90 days." },
 *   ],
 *   image: "/images/case-studies/real-estate-leads.jpg",
 *   seo: { title: "…", description: "…" },
 * }
 */

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  city?: string;
  result: string;
  metric: string;
  description: string;
  challengeHtml: string;
  publishedAt: string;
  modifiedAt?: string;
  heroMetrics: { value: string; label: string }[];
  approachSteps: { title: string; description: string }[];
  results: { value: string; label: string; description: string }[];
  testimonial?: { quote: string; name: string; role: string; company: string };
  image?: string;
  draft?: boolean;
  seo?: Seo;
}

export const caseStudies: CaseStudy[] = [];

export const publishedCaseStudies: CaseStudy[] = caseStudies.filter((c) => !c.draft);

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return publishedCaseStudies.find((c) => c.slug === slug);
}
