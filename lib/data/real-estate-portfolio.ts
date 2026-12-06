/**
 * Real estate campaign — static portfolio configuration.
 *
 * ┌─ HOW TO ADD A PROJECT ────────────────────────────────────────────────┐
 * │ 1. Copy an existing entry below and give it a new unique "id"/"slug". │
 * │ 2. Add screenshots under:                                            │
 * │    public/images/real-estate/portfolio/<slug>/desktop.webp           │
 * │    public/images/real-estate/portfolio/<slug>/mobile.webp (optional) │
 * │ 3. Set "websiteUrl" to the live site, "visible" to true.             │
 * │ 4. Rebuild & deploy — no component changes needed.                   │
 * └──────────────────────────────────────────────────────────────────────┘
 *
 * Rules:
 * - Never publish fake projects or placeholder URLs. If a project is not
 *   ready, keep the entry but set "visible": false.
 * - "projectType" distinguishes real client work from demos:
 *     client-project      → delivered for a real client (needs websiteUrl)
 *     demo-project        → Optimax design concept, badge shows "Concept Design"
 *     team-previous-work  → work done by the team elsewhere, badged accordingly
 * - Featured projects always render first, then by "sortOrder".
 */

import { realEstateSiteProjects, type PortfolioCategoryId } from "@/lib/data/portfolio";

export type { PortfolioCategoryId };

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategoryId | "all"; label: string }[] = [
  { id: "all", label: "All Websites" },
  { id: "broker", label: "Broker Websites" },
  { id: "channel-partner", label: "Channel Partner Websites" },
  { id: "builder-developer", label: "Builder & Developer Websites" },
  { id: "project-landing", label: "Project Landing Pages" },
  { id: "luxury", label: "Luxury Real Estate Websites" },
  { id: "property-listing", label: "Property Listing Websites" },
];

export type PortfolioProjectType = "client-project" | "demo-project" | "team-previous-work";

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  category: PortfolioCategoryId;
  description: string;
  /** Live website URL. Leave empty for concept designs — the live button is hidden. */
  websiteUrl: string;
  desktopImage: string;
  mobileImage?: string;
  imageAlt: string;
  /** Slug of a published case study — renders a "Read Case Study" link. */
  caseStudySlug?: string;
  projectType: PortfolioProjectType;
  attribution: string;
  featured: boolean;
  visible: boolean;
  sortOrder: number;
}

export const PORTFOLIO_TYPE_BADGE: Record<PortfolioProjectType, string | null> = {
  "client-project": null,
  "demo-project": "Concept Design",
  "team-previous-work": "Team's Previous Work",
};

/* Genuine team-delivered projects from the shared portfolio data source,
 * followed by labelled concept designs for uncovered categories. */
const genuineProjects: PortfolioProject[] = realEstateSiteProjects.map((p, i) => ({
  id: p.id,
  title: p.title,
  slug: p.slug,
  category: p.campaignCategory ?? "broker",
  description: p.description,
  websiteUrl: p.live ? p.websiteUrl : "",
  caseStudySlug: p.caseStudySlug,
  desktopImage: p.desktopImage,
  mobileImage: p.mobileImage,
  imageAlt: p.imageAlt,
  projectType: "team-previous-work",
  attribution: "",
  featured: p.featured,
  visible: true,
  sortOrder: i,
}));

const conceptProjects: PortfolioProject[] = [
  {
    id: "concept-listing-portal",
    title: "Property Listing Portal",
    slug: "property-listing-portal",
    category: "property-listing",
    description:
      "Concept design for a property listing website with map search, filters and enquiry capture.",
    websiteUrl: "",
    desktopImage: "/industries/real-estate-2.jpg",
    imageAlt: "Property listing website concept with map search and listing cards",
    projectType: "demo-project",
    attribution: "",
    featured: false,
    visible: true,
    sortOrder: 100,
  },
  {
    id: "concept-lead-crm",
    title: "Broker Website with Lead Dashboard",
    slug: "broker-lead-dashboard",
    category: "broker",
    description:
      "Concept design for a broker website that routes property enquiries into a lead dashboard.",
    websiteUrl: "",
    desktopImage: "/industries/real-estate-1.jpg",
    imageAlt: "Broker website concept showing lead routing dashboard",
    projectType: "demo-project",
    attribution: "",
    featured: false,
    visible: true,
    sortOrder: 101,
  },
  {
    id: "concept-builder-site",
    title: "Developer Project Showcase",
    slug: "developer-project-showcase",
    category: "builder-developer",
    description:
      "Concept design for a developer website showcasing projects, amenities and site visit enquiries.",
    websiteUrl: "",
    desktopImage: "/industries/real-estate-3.jpg",
    imageAlt: "Developer website concept with project showcase layout",
    projectType: "demo-project",
    attribution: "",
    featured: false,
    visible: true,
    sortOrder: 102,
  },
];

export const realEstatePortfolio: PortfolioProject[] = [
  ...genuineProjects,
  ...conceptProjects,
];

/** Projects shown on the page — featured first, then by sortOrder. */
export function getVisiblePortfolio(): PortfolioProject[] {
  return realEstatePortfolio
    .filter((p) => p.visible)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder);
}
