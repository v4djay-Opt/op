/**
 * Sitewide portfolio — static data.
 *
 * Source: owner's previous studio portfolio (shouryaaglobal.com/portfolio),
 * imported 2026-12-06. Every entry is a real project delivered by the team
 * under a previous studio brand — therefore projectType is always
 * "team-previous-work". Do NOT relabel as Optimax Studio client work.
 *
 * Screenshots live in public/images/portfolio/<slug>/desktop.webp and
 * mobile.webp. plots-gurgaon and sunshine-consulting use archived shots
 * because the live sites were unreachable on import day (live: false,
 * no live-website button).
 */

export type SiteProjectCategory = "interior-design" | "real-estate" | "business";

export type PortfolioCategoryId =
  | "broker"
  | "channel-partner"
  | "builder-developer"
  | "project-landing"
  | "luxury"
  | "property-listing";

export interface SiteProject {
  id: string;
  slug: string;
  title: string;
  category: SiteProjectCategory;
  /** Human-readable industry label shown on cards. */
  industry: string;
  description: string;
  /** Live URL. Empty string when the site is unavailable — hides the live button. */
  websiteUrl: string;
  live: boolean;
  desktopImage: string;
  mobileImage?: string;
  imageAlt: string;
  features: string[];
  projectType: "team-previous-work";
  /** Real-estate projects only — maps onto the campaign portfolio filter. */
  campaignCategory?: PortfolioCategoryId;
  /** Slug of the matching entry in lib/data/case-studies.ts, if published. */
  caseStudySlug?: string;
  featured: boolean;
  sortOrder: number;
}

export const PORTFOLIO_SECTION_CATEGORIES: { id: SiteProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "interior-design", label: "Interior & Home Design" },
  { id: "real-estate", label: "Real Estate" },
  { id: "business", label: "Business & Other" },
];

const IMG = (slug: string) => `/images/portfolio/${slug}`;

export const siteProjects: SiteProject[] = [
  /* ── Interior & Home Design ──────────────────────────────────────── */
  {
    id: "inoovate-home-interior",
    slug: "inoovate-home-interior",
    caseStudySlug: "inoovate-home-interior-website",
    title: "Inoovate Home Interior",
    category: "interior-design",
    industry: "Interior Design",
    description:
      "An interior design studio website showcasing modular kitchens, home interiors, and turnkey design services across Delhi NCR.",
    websiteUrl: "https://inoovatehomeinterior.in/",
    live: true,
    desktopImage: `${IMG("inoovate-home-interior")}/desktop.webp`,
    mobileImage: `${IMG("inoovate-home-interior")}/mobile.webp`,
    imageAlt: "Inoovate Home Interior website homepage showing interior design services",
    features: ["Modular kitchen showcase", "Turnkey design services", "Delhi NCR service area", "Direct enquiry path"],
    projectType: "team-previous-work",
    featured: true,
    sortOrder: 1,
  },
  {
    id: "inoovate",
    slug: "inoovate",
    title: "Inoovate",
    category: "interior-design",
    industry: "Interior Design",
    description:
      "A home and office interiors website presenting design services, project inspiration, and a direct enquiry path.",
    websiteUrl: "https://inoovate.in/",
    live: true,
    desktopImage: `${IMG("inoovate")}/desktop.webp`,
    mobileImage: `${IMG("inoovate")}/mobile.webp`,
    imageAlt: "Inoovate website homepage presenting home and office interior services",
    features: ["Home & office interiors", "Project inspiration gallery", "Enquiry path"],
    projectType: "team-previous-work",
    featured: false,
    sortOrder: 2,
  },
  {
    id: "dream-home-interio",
    slug: "dream-home-interio",
    caseStudySlug: "dream-home-interio-website",
    title: "Dream Home Interio",
    category: "interior-design",
    industry: "Interior Design",
    description:
      "An interior design website for a Gurugram studio, organised around room-by-room services, featured projects, and consultation enquiries.",
    websiteUrl: "https://dreamhomeinterio.in/",
    live: true,
    desktopImage: `${IMG("dream-home-interio")}/desktop.webp`,
    mobileImage: `${IMG("dream-home-interio")}/mobile.webp`,
    imageAlt: "Dream Home Interio website homepage for a Gurugram interior design studio",
    features: ["Room-by-room services", "Featured projects", "Consultation enquiries"],
    projectType: "team-previous-work",
    featured: true,
    sortOrder: 3,
  },
  {
    id: "md-interior-decorator",
    slug: "md-interior-decorator",
    title: "MD Interior Decorator",
    category: "interior-design",
    industry: "Interior Design",
    description:
      "A service website showcasing residential and commercial interiors, modular kitchens, custom furniture, and turnkey solutions.",
    websiteUrl: "https://mdinteriordecorator.in/",
    live: true,
    desktopImage: `${IMG("md-interior-decorator")}/desktop.webp`,
    mobileImage: `${IMG("md-interior-decorator")}/mobile.webp`,
    imageAlt: "MD Interior Decorator website homepage with residential and commercial interior services",
    features: ["Residential & commercial interiors", "Modular kitchens", "Custom furniture", "Turnkey solutions"],
    projectType: "team-previous-work",
    featured: false,
    sortOrder: 4,
  },

  /* ── Real Estate ─────────────────────────────────────────────────── */
  {
    id: "shree-ganesh-realty",
    slug: "shree-ganesh-realty",
    caseStudySlug: "shree-ganesh-realty-brand",
    title: "Shree Ganesh Realty",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A Gurugram website with separate paths for property advisory and turnkey home interiors under one brand.",
    websiteUrl: "https://shriganeshrealty.com/",
    live: true,
    desktopImage: `${IMG("shree-ganesh-realty")}/desktop.webp`,
    mobileImage: `${IMG("shree-ganesh-realty")}/mobile.webp`,
    imageAlt: "Shree Ganesh Realty website homepage with property advisory and home interiors",
    features: ["Property advisory", "Home interiors path", "Single-brand dual services"],
    projectType: "team-previous-work",
    campaignCategory: "broker",
    featured: true,
    sortOrder: 10,
  },
  {
    id: "palm-city-haridwar",
    slug: "palm-city-haridwar",
    caseStudySlug: "palm-city-haridwar-plots",
    title: "Palm City Haridwar",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A residential plotted development landing page with amenities, plot sizes, location details, a gallery, and a site-visit enquiry.",
    websiteUrl: "https://palmcityharidwar.co.in/",
    live: true,
    desktopImage: `${IMG("palm-city-haridwar")}/desktop.webp`,
    mobileImage: `${IMG("palm-city-haridwar")}/mobile.webp`,
    imageAlt: "Palm City Haridwar landing page for residential plots with site-visit booking",
    features: ["Plotted development", "Amenities & plot sizes", "Project gallery", "Site-visit enquiry"],
    projectType: "team-previous-work",
    campaignCategory: "project-landing",
    featured: true,
    sortOrder: 11,
  },
  {
    id: "plots-gurgaon",
    slug: "plots-gurgaon",
    title: "Plots Gurgaon",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A website focused on plotted real estate in Gurgaon, organised around locations, plot sizes, and direct site-visit enquiries.",
    websiteUrl: "",
    live: false,
    desktopImage: `${IMG("plots-gurgaon")}/desktop.webp`,
    imageAlt: "Plots Gurgaon website homepage for plotted real estate organised by location",
    features: ["Plotted real estate", "Location-based browsing", "Site-visit enquiries"],
    projectType: "team-previous-work",
    campaignCategory: "property-listing",
    featured: false,
    sortOrder: 12,
  },
  {
    id: "vantara-farms",
    slug: "vantara-farms",
    caseStudySlug: "vantara-farms-landing",
    title: "Vantara Farms",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A farmhouse project website near Haridwar that presents the development and gives visitors a clear route to request a private site visit.",
    websiteUrl: "https://vantarafarms.co.in/",
    live: true,
    desktopImage: `${IMG("vantara-farms")}/desktop.webp`,
    mobileImage: `${IMG("vantara-farms")}/mobile.webp`,
    imageAlt: "Vantara Farms website homepage for a farmhouse development near Haridwar",
    features: ["Farmhouse development", "Private site-visit requests", "Single-project presentation"],
    projectType: "team-previous-work",
    campaignCategory: "project-landing",
    featured: false,
    sortOrder: 13,
  },
  {
    id: "urban-roots-realty",
    slug: "urban-roots-realty",
    caseStudySlug: "urban-roots-realty-portal",
    title: "Urban Roots Realty",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A Gurgaon and NCR real estate website with separate residential and commercial listings and neighbourhood discovery.",
    websiteUrl: "https://urbanrootsrealty.co.in/",
    live: true,
    desktopImage: `${IMG("urban-roots-realty")}/desktop.webp`,
    mobileImage: `${IMG("urban-roots-realty")}/mobile.webp`,
    imageAlt: "Urban Roots Realty website homepage with residential and commercial property listings",
    features: ["Residential & commercial listings", "Neighbourhood discovery", "NCR coverage"],
    projectType: "team-previous-work",
    campaignCategory: "property-listing",
    featured: true,
    sortOrder: 14,
  },
  {
    id: "wave-india-realty",
    slug: "wave-india-realty",
    caseStudySlug: "wave-india-realty-portal",
    title: "Wave India Realty",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A Gurugram property website that highlights featured listings, neighbourhoods, and real estate insights.",
    websiteUrl: "https://waveindiarealty.com/",
    live: true,
    desktopImage: `${IMG("wave-india-realty")}/desktop.webp`,
    mobileImage: `${IMG("wave-india-realty")}/mobile.webp`,
    imageAlt: "Wave India Realty website homepage highlighting featured property listings",
    features: ["Featured listings", "Neighbourhood guides", "Real estate insights"],
    projectType: "team-previous-work",
    campaignCategory: "property-listing",
    featured: false,
    sortOrder: 15,
  },
  {
    id: "viha-realtors",
    slug: "viha-realtors",
    caseStudySlug: "viha-realtors-website",
    title: "VIHA Realtors",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A property discovery website with location-based browsing and dedicated sections for commercial and luxury residential listings.",
    websiteUrl: "https://vihareaaltors.com/",
    live: true,
    desktopImage: `${IMG("viha-realtors")}/desktop.webp`,
    mobileImage: `${IMG("viha-realtors")}/mobile.webp`,
    imageAlt: "VIHA Realtors website homepage with location-based property browsing",
    features: ["Location-based browsing", "Commercial listings", "Luxury residential section"],
    projectType: "team-previous-work",
    campaignCategory: "broker",
    featured: false,
    sortOrder: 16,
  },
  {
    id: "investors-first",
    slug: "investors-first",
    caseStudySlug: "investors-first-portal",
    title: "Investors First",
    category: "real-estate",
    industry: "Real Estate",
    description:
      "A Gurugram real estate website featuring premium listings, neighbourhood information, and developer partners.",
    websiteUrl: "https://investorsfirst.co.in/",
    live: true,
    desktopImage: `${IMG("investors-first")}/desktop.webp`,
    mobileImage: `${IMG("investors-first")}/mobile.webp`,
    imageAlt: "Investors First website homepage featuring premium Gurugram property listings",
    features: ["Premium listings", "Neighbourhood information", "Developer partners"],
    projectType: "team-previous-work",
    campaignCategory: "broker",
    featured: true,
    sortOrder: 17,
  },
  {
    id: "sunshine-consulting",
    slug: "sunshine-consulting",
    title: "Sunshine Consulting",
    category: "real-estate",
    industry: "Real Estate Consulting",
    description:
      "A website built for Sunshine Consulting, presenting the consultancy's services and a clear enquiry route.",
    websiteUrl: "",
    live: false,
    desktopImage: `${IMG("sunshine-consulting")}/desktop.webp`,
    imageAlt: "Sunshine Consulting website homepage presenting consultancy services",
    features: ["Consultancy services", "Enquiry route"],
    projectType: "team-previous-work",
    campaignCategory: "broker",
    featured: false,
    sortOrder: 18,
  },

  /* ── Business & Other ────────────────────────────────────────────── */
  {
    id: "webkare-digital",
    slug: "webkare-digital",
    title: "Webkare Digital",
    category: "business",
    industry: "Digital Agency",
    description:
      "A digital agency showcase built around expressive typography and motion.",
    websiteUrl: "https://webkaredigital.com/",
    live: true,
    desktopImage: `${IMG("webkare-digital")}/desktop.webp`,
    mobileImage: `${IMG("webkare-digital")}/mobile.webp`,
    imageAlt: "Webkare Digital agency website homepage with expressive typography",
    features: ["Agency showcase", "Expressive typography", "Motion design"],
    projectType: "team-previous-work",
    featured: true,
    sortOrder: 20,
  },
  {
    id: "vijay-construction",
    slug: "vijay-construction",
    title: "Vijay Construction",
    category: "business",
    industry: "Construction",
    description:
      "A Gorakhpur construction website that explains service scopes, the project process, and how to make an enquiry.",
    websiteUrl: "https://vijaycontstruction.in/",
    live: true,
    desktopImage: `${IMG("vijay-construction")}/desktop.webp`,
    mobileImage: `${IMG("vijay-construction")}/mobile.webp`,
    imageAlt: "Vijay Construction website homepage explaining construction services and process",
    features: ["Service scopes", "Project process", "Enquiry path"],
    projectType: "team-previous-work",
    featured: false,
    sortOrder: 21,
  },
  {
    id: "vedic-heritage",
    slug: "vedic-heritage",
    title: "Vedic Heritage",
    category: "business",
    industry: "Agri Products",
    description:
      "A cattle feed website for a business in Bikapur, Ayodhya, featuring products, ordering information, and educational content.",
    websiteUrl: "https://vedic-heritage.in/",
    live: true,
    desktopImage: `${IMG("vedic-heritage")}/desktop.webp`,
    mobileImage: `${IMG("vedic-heritage")}/mobile.webp`,
    imageAlt: "Vedic Heritage cattle feed website homepage with product information",
    features: ["Product catalogue", "Ordering information", "Educational content"],
    projectType: "team-previous-work",
    featured: false,
    sortOrder: 22,
  },
  {
    id: "gemfusions",
    slug: "gemfusions",
    caseStudySlug: "gemfusions-store",
    title: "GemFusions",
    category: "business",
    industry: "E-commerce",
    description:
      "An online storefront for gemstones, rudraksha, and spiritual jewellery, organised by categories and featured collections.",
    websiteUrl: "https://gemfusions.co.in/",
    live: true,
    desktopImage: `${IMG("gemfusions")}/desktop.webp`,
    mobileImage: `${IMG("gemfusions")}/mobile.webp`,
    imageAlt: "GemFusions online storefront homepage for gemstones and spiritual jewellery",
    features: ["Online storefront", "Category browsing", "Featured collections"],
    projectType: "team-previous-work",
    featured: true,
    sortOrder: 23,
  },
  {
    id: "astroyuug",
    slug: "astroyuug",
    title: "Astroyuug",
    category: "business",
    industry: "Astrology Services",
    description:
      "An astrology services website with service information, customer reviews, and contact options.",
    websiteUrl: "https://astroyuug.com/",
    live: true,
    desktopImage: `${IMG("astroyuug")}/desktop.webp`,
    mobileImage: `${IMG("astroyuug")}/mobile.webp`,
    imageAlt: "Astroyuug astrology services website homepage",
    features: ["Service information", "Customer reviews", "Contact options"],
    projectType: "team-previous-work",
    featured: false,
    sortOrder: 24,
  },
];

export const featuredProjects = siteProjects
  .filter((p) => p.featured)
  .sort((a, b) => a.sortOrder - b.sortOrder);

export const realEstateSiteProjects = siteProjects.filter(
  (p) => p.category === "real-estate"
);
