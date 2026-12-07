import type { Seo } from "@/lib/seo";

/*
 * Case studies — managed manually in code.
 *
 * Every entry below documents a real project delivered by the Optimax
 * Studio team under a previous studio brand (attribution:
 * "team-previous-work"). Content is evidence-based: it describes the
 * live website, its observable functionality and the verified
 * technology stack detected on import day (2026-12-06).
 *
 * Rules:
 * - Never fabricate metrics, timelines, challenges or testimonials.
 *   `result`/`metric` stay EMPTY unless a verifiable number exists —
 *   the template renders a qualitative layout when they are absent.
 * - `results[]` holds delivered capabilities, not business outcomes.
 * - Keep an entry hidden with `draft: true`.
 */

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  city?: string;
  /** Optional headline stat — leave empty unless independently verifiable. */
  result?: string;
  metric?: string;
  description: string;
  /** Project + client business overview (rendered as "Project Overview"). */
  overviewHtml?: string;
  /** "The Challenge" section — use only with a real documented challenge. */
  challengeHtml?: string;
  publishedAt: string;
  modifiedAt?: string;
  heroMetrics: { value: string; label: string }[];
  approachSteps: { title: string; description: string }[];
  /** Delivered capabilities — qualitative, factual, verifiable on the live site. */
  results: { value: string; label: string; description: string }[];
  testimonial?: { quote: string; name: string; role: string; company: string };
  /** Observable website features (from the live site). */
  keyFeatures?: string[];
  /** Verified technology stack (detected on the live site). */
  techStack?: string[];
  /** Concrete deliverables list. */
  deliverables?: string[];
  /** Live project URL — renders the "Visit Live Website" button. */
  websiteUrl?: string;
  /** Real delivery duration — display only when the owner supplies it. */
  duration?: string;
  image?: string;
  mobileImage?: string;
  imageAlt?: string;
  /** Slug of the matching entry in lib/data/portfolio.ts. */
  portfolioSlug?: string;
  /** Relevant service/industry page for the sidebar cross-link. */
  relatedService?: { label: string; href: string };
  /** "full" = editorial depth; "showcase" = shorter evidence-based write-up. */
  format?: "full" | "showcase";
  featured?: boolean;
  /** Honest attribution — team-previous-work is badged in the UI. */
  attribution?: string;
  draft?: boolean;
  seo?: Seo;
}

const PREV = "Delivered by the Optimax Studio team under a previous studio brand.";

export const caseStudies: CaseStudy[] = [
  /* ═══════════════ REAL ESTATE ═══════════════ */

  {
    slug: "palm-city-haridwar-plots",
    title: "Palm City Haridwar — Plotted Development Landing Page",
    client: "Palm City Haridwar",
    industry: "Real Estate",
    city: "Haridwar",
    description:
      "A focused landing page for a RERA-registered residential plotted development in Haridwar, built around one conversion goal: booking site visits.",
    overviewHtml: `<p>Palm City Haridwar is a gated residential plotted development in Haridwar, Uttarakhand, registered under RERA number UKREP03260000722. The project sells residential plots in the 100–300 sq yd range inside a township that advertises 24/7 security, ready infrastructure and clear legal title.</p>
<p>The website is a single-purpose landing page: every section answers a question a plot buyer asks before a site visit — what the project is, what amenities it offers, which plot sizes are available, where it sits relative to Haridwar, and what it looks like on the ground.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "RERA", label: "UKREP03260000722" },
      { value: "100–300", label: "Sq yd plot range" },
      { value: "1", label: "Conversion goal" },
    ],
    approachSteps: [
      { title: "Single-goal layout", description: "Structured the page as a linear narrative — overview, highlights, amenities, sizes, location, gallery — ending every scroll depth with a site-visit CTA." },
      { title: "Trust-first hero", description: "Placed the RERA registration number, security and plot-size range above the fold next to the enquiry form." },
      { title: "Persistent enquiry form", description: "Kept the name + phone form visible in the hero with a consent checkbox, backed by call and WhatsApp buttons." },
      { title: "Mobile-first build", description: "Delivered the same enquiry flow on mobile with tap-to-call and WhatsApp links." },
    ],
    results: [
      { value: "Live", label: "Production landing page", description: "Public site at palmcityharidwar.co.in." },
      { value: "7", label: "Information sections", description: "Overview, highlights, amenities, sizes, location, gallery, contact." },
      { value: "3", label: "Enquiry channels", description: "Inline form, phone and WhatsApp." },
    ],
    keyFeatures: [
      "RERA registration displayed in the hero",
      "Plot size and pricing table (100–300 sq yd)",
      "Amenities and location-advantage sections",
      "Project photo gallery",
      "Inline site-visit enquiry form with consent",
      "Tap-to-call and WhatsApp buttons",
    ],
    techStack: ["Bootstrap", "jQuery", "WhatsApp integration"],
    deliverables: [
      "Responsive single-page website",
      "Site-visit enquiry form",
      "Project gallery section",
      "Click-to-call and WhatsApp contact links",
      "Privacy policy page",
    ],
    websiteUrl: "https://palmcityharidwar.co.in/",
    image: "/images/portfolio/palm-city-haridwar/desktop.webp",
    mobileImage: "/images/portfolio/palm-city-haridwar/mobile.webp",
    imageAlt: "Palm City Haridwar landing page hero with site-visit booking form",
    portfolioSlug: "palm-city-haridwar",
    relatedService: { label: "Real Estate Website Package", href: "/real-estate-website-development" },
    format: "full",
    featured: true,
    attribution: PREV,
    seo: {
      title: "Palm City Haridwar — Real Estate Landing Page Case Study",
      description: "How our team built a RERA-registered plotted development landing page with amenities, plot sizes, gallery and a site-visit enquiry flow.",
    },
  },

  {
    slug: "vantara-farms-landing",
    title: "Vantara Farms — Farmhouse Project Landing Page",
    client: "Vantara Farms",
    industry: "Real Estate",
    city: "Haridwar",
    description:
      "A premium single-project website for a 31-farmhouse development near Haridwar, built to convert interest into private site visits.",
    overviewHtml: `<p>Vantara Farms is a farmhouse development near Haridwar. The site's own positioning line — "31 farmhouses. And that's the point." — sets the tone: scarcity and exclusivity drive the pitch.</p>
<p>The website presents the project, its amenities and its location, then routes every interested visitor toward one action: scheduling a private site visit. Contact is handled through phone and email links surfaced throughout the page.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "31", label: "Farmhouses in project" },
      { value: "1", label: "Primary CTA" },
    ],
    approachSteps: [
      { title: "Positioning-led hero", description: "Led with the project's exclusivity rather than generic real-estate copy." },
      { title: "Sectioned storytelling", description: "Overview, project, amenities and location sections answer buyer questions in sequence." },
      { title: "Private-visit funnel", description: "Kept 'Schedule a Private Site Visit' as the single dominant call to action." },
      { title: "Gallery support", description: "Used a project gallery to let visuals carry the premium positioning." },
    ],
    results: [
      { value: "Live", label: "Production website", description: "Public site at vantarafarms.co.in." },
      { value: "4", label: "Story sections", description: "Overview, project, amenities, location." },
      { value: "2", label: "Contact channels", description: "Phone and email surfaced site-wide." },
    ],
    keyFeatures: [
      "Exclusivity-led hero copy ('31 farmhouses')",
      "Amenities and location sections",
      "Project gallery",
      "Private site-visit scheduling CTA",
      "Phone and email contact links",
    ],
    techStack: ["Custom front-end build"],
    deliverables: [
      "Responsive single-project website",
      "Site-visit enquiry flow",
      "Project gallery",
      "Direct contact links",
    ],
    websiteUrl: "https://vantarafarms.co.in/",
    image: "/images/portfolio/vantara-farms/desktop.webp",
    mobileImage: "/images/portfolio/vantara-farms/mobile.webp",
    imageAlt: "Vantara Farms website hero presenting a farmhouse development near Haridwar",
    portfolioSlug: "vantara-farms",
    relatedService: { label: "Real Estate Website Package", href: "/real-estate-website-development" },
    format: "full",
    featured: false,
    attribution: PREV,
    seo: {
      title: "Vantara Farms — Farmhouse Project Website Case Study",
      description: "A premium single-project website for a 31-farmhouse development — amenities, gallery and a private site-visit funnel.",
    },
  },

  {
    slug: "urban-roots-realty-portal",
    title: "Urban Roots Realty — Residential & Commercial Property Portal",
    client: "Urban Roots Realty",
    industry: "Real Estate",
    city: "Gurgaon",
    description:
      "A Gurgaon and NCR property website with separate residential and commercial listing paths, neighbourhood pages and a testimonials section.",
    overviewHtml: `<p>Urban Roots Realty operates across Gurgaon and the wider NCR market. The website splits its catalogue into residential and commercial tracks and adds dedicated neighbourhood pages for key corridors — Dwarka Expressway and Sohna (South of Gurgaon) among them.</p>
<p>Beyond listings, the site carries an about page, a blog, testimonials and a contact route — a full brochure-and-listings presence rather than a single landing page.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "2", label: "Listing tracks" },
      { value: "NCR", label: "Coverage" },
    ],
    approachSteps: [
      { title: "Dual-track architecture", description: "Separated residential and commercial listings so each visitor lands in the right catalogue immediately." },
      { title: "Neighbourhood pages", description: "Built location-specific sections for growth corridors like Dwarka Expressway and Sohna." },
      { title: "Trust layering", description: "Added testimonials and a blog to support credibility beyond the listing grid." },
      { title: "Performance-minded UI", description: "Used a utility-first front end with a lightweight slider for featured properties." },
    ],
    results: [
      { value: "Live", label: "Production portal", description: "Public site at urbanrootsrealty.co.in." },
      { value: "2", label: "Featured listing sections", description: "Featured Residential and Featured Commercial." },
      { value: "4+", label: "Neighbourhood areas", description: "Including Dwarka Expressway and Sohna corridors." },
    ],
    keyFeatures: [
      "Separate residential and commercial listing sections",
      "Neighbourhood pages for NCR corridors",
      "Featured property sliders",
      "Client testimonials section",
      "Blog and about pages",
      "Property-type browsing (SCO, plots/land)",
    ],
    techStack: ["Tailwind CSS", "Swiper", "Google tag (gtag)", "WhatsApp integration"],
    deliverables: [
      "Responsive property portal",
      "Dual listing architecture",
      "Neighbourhood content sections",
      "Testimonials and blog modules",
      "Contact and enquiry routes",
    ],
    websiteUrl: "https://urbanrootsrealty.co.in/",
    image: "/images/portfolio/urban-roots-realty/desktop.webp",
    mobileImage: "/images/portfolio/urban-roots-realty/mobile.webp",
    imageAlt: "Urban Roots Realty homepage with featured residential and commercial listings",
    portfolioSlug: "urban-roots-realty",
    relatedService: { label: "Real Estate Website Package", href: "/real-estate-website-development" },
    format: "full",
    featured: true,
    attribution: PREV,
    seo: {
      title: "Urban Roots Realty — Property Portal Case Study",
      description: "A Gurgaon/NCR property portal with dual residential-commercial listings, neighbourhood pages and testimonials.",
    },
  },

  {
    slug: "wave-india-realty-portal",
    title: "Wave India Realty — Property Website with Market Insights",
    client: "Wave India Realty",
    industry: "Real Estate",
    city: "Gurgaon",
    description:
      "A Gurugram property website that pairs featured listings and prime neighbourhoods with client stories and market insights.",
    overviewHtml: `<p>Wave India Realty is a Gurugram-based property business. Its website combines the usual listing presentation — featured properties and neighbourhood highlights — with editorial content under 'Latest Insights' and social proof under 'Client Stories'.</p>
<p>The site also publishes company-facing pages: Our Story, Partners and Careers, positioning the brand beyond a simple listings board.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "4", label: "Homepage sections" },
      { value: "3", label: "Content tracks" },
    ],
    approachSteps: [
      { title: "Listings plus editorial", description: "Paired the property grid with market-insights content to support organic discovery." },
      { title: "Animated presentation", description: "Used a motion library for section reveals and a slider for featured properties." },
      { title: "Brand depth", description: "Added Our Story, Partners and Careers pages for credibility." },
    ],
    results: [
      { value: "Live", label: "Production website", description: "Public site at waveindiarealty.com." },
      { value: "2", label: "Proof sections", description: "Client stories and partner listings." },
      { value: "1", label: "Insights channel", description: "Latest Insights editorial section." },
    ],
    keyFeatures: [
      "Featured property listings",
      "Prime neighbourhood highlights",
      "Client stories section",
      "Latest insights / market content",
      "Company pages (story, partners, careers)",
    ],
    techStack: ["Tailwind CSS", "GSAP", "Swiper"],
    deliverables: [
      "Responsive property website",
      "Listings and neighbourhood sections",
      "Editorial insights section",
      "Company profile pages",
    ],
    websiteUrl: "https://waveindiarealty.com/",
    image: "/images/portfolio/wave-india-realty/desktop.webp",
    mobileImage: "/images/portfolio/wave-india-realty/mobile.webp",
    imageAlt: "Wave India Realty homepage featuring property listings and neighbourhood highlights",
    portfolioSlug: "wave-india-realty",
    relatedService: { label: "Real Estate Website Package", href: "/real-estate-website-development" },
    format: "full",
    featured: false,
    attribution: PREV,
    seo: {
      title: "Wave India Realty — Property Website Case Study",
      description: "A Gurugram property website with featured listings, neighbourhoods, client stories and market insights.",
    },
  },

  {
    slug: "investors-first-portal",
    title: "Investors First — Premium Property Portal with Agent Portal",
    client: "Investors First",
    industry: "Real Estate",
    city: "Gurgaon",
    description:
      "A Gurugram real estate website featuring premium listings, neighbourhood guides, developer partners and a dedicated agent portal.",
    overviewHtml: `<p>Investors First positions itself at the premium end of the Gurugram market. The website leads with featured listings and neighbourhood content, and reinforces credibility through named partner developers and client testimonials.</p>
<p>Unusually for a broker-style site, it also exposes an Agent Portal route — a sign the build anticipated partner-side workflows alongside the buyer-facing front end.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "5", label: "Homepage sections" },
      { value: "1", label: "Agent portal" },
    ],
    approachSteps: [
      { title: "Premium presentation", description: "Led with curated featured listings and neighbourhood storytelling." },
      { title: "Partner credibility", description: "Surfaced partner developers alongside client testimonials." },
      { title: "Dual audience", description: "Served buyers on the front end while reserving an agent portal route." },
    ],
    results: [
      { value: "Live", label: "Production portal", description: "Public site at investorsfirst.co.in." },
      { value: "2", label: "Listing tracks", description: "Residential and commercial sections." },
      { value: "2", label: "Credibility blocks", description: "Client testimonials and partner developers." },
    ],
    keyFeatures: [
      "Featured premium listings",
      "Neighbourhood guides",
      "Builders/partner-developer section",
      "Client testimonials",
      "Insights content",
      "Agent portal route",
    ],
    techStack: ["Tailwind CSS", "GSAP", "Swiper"],
    deliverables: [
      "Responsive property portal",
      "Premium listing presentation",
      "Neighbourhood and developer sections",
      "Agent portal entry point",
    ],
    websiteUrl: "https://investorsfirst.co.in/",
    image: "/images/portfolio/investors-first/desktop.webp",
    mobileImage: "/images/portfolio/investors-first/mobile.webp",
    imageAlt: "Investors First homepage with premium Gurugram property listings",
    portfolioSlug: "investors-first",
    relatedService: { label: "Real Estate Website Package", href: "/real-estate-website-development" },
    format: "full",
    featured: false,
    attribution: PREV,
    seo: {
      title: "Investors First — Premium Property Portal Case Study",
      description: "A Gurugram property portal with premium listings, neighbourhood guides, developer partners and an agent portal.",
    },
  },

  {
    slug: "viha-realtors-website",
    title: "VIHA Realtors — Location-Based Property Discovery Website",
    client: "VIHA Realtors",
    industry: "Real Estate",
    description:
      "A property discovery website organised by location, with dedicated commercial and luxury-residential sections and user accounts.",
    overviewHtml: `<p>VIHA Realtors' website is built around location-first browsing: visitors navigate by corridor — Golf Course Road, Golf Course Extension, Southern Peripheral Road, Sohna Road, New Gurgaon and Dwarka Expressway — before reaching listings.</p>
<p>The catalogue splits into luxury residential and commercial project sections, and the platform supports sign-in and registration, a news and blog channel, and a cart flow inherited from its WooCommerce foundation.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "6", label: "Location corridors" },
      { value: "2", label: "Catalogue sections" },
    ],
    approachSteps: [
      { title: "Location-first IA", description: "Organised the catalogue by micro-market corridors so buyers navigate by geography." },
      { title: "Segmented catalogues", description: "Separated luxury residential and commercial project sections." },
      { title: "CMS foundation", description: "Delivered on WordPress + Elementor so the team could manage projects and news in-house." },
      { title: "Account support", description: "Included sign-in/registration for returning visitors." },
    ],
    results: [
      { value: "Live", label: "Production website", description: "Public site at vihareaaltors.com." },
      { value: "6", label: "Location corridors", description: "Golf Course Road, GCE, SPR, Sohna Road, New Gurgaon, Dwarka Expressway." },
      { value: "2", label: "User-facing sections", description: "Luxury residential and commercial projects." },
    ],
    keyFeatures: [
      "Location-based browsing across six corridors",
      "Luxury residential project section",
      "Commercial project section",
      "User sign-in and registration",
      "News and blog channel",
      "WooCommerce-backed cart flow",
    ],
    techStack: ["WordPress 6.6", "Elementor 3.23", "WooCommerce", "Google Site Kit"],
    deliverables: [
      "CMS-managed property website",
      "Location-first information architecture",
      "Dual project catalogues",
      "User accounts",
      "Blog/news module",
    ],
    websiteUrl: "https://vihareaaltors.com/",
    image: "/images/portfolio/viha-realtors/desktop.webp",
    mobileImage: "/images/portfolio/viha-realtors/mobile.webp",
    imageAlt: "VIHA Realtors homepage with location-based property browsing",
    portfolioSlug: "viha-realtors",
    relatedService: { label: "Real Estate Website Package", href: "/real-estate-website-development" },
    format: "full",
    featured: false,
    attribution: PREV,
    seo: {
      title: "VIHA Realtors — Property Discovery Website Case Study",
      description: "A location-first property website covering six Gurgaon corridors with luxury and commercial catalogues.",
    },
  },

  {
    slug: "shree-ganesh-realty-brand",
    title: "Shree Ganesh Realty — Dual-Brand Real Estate & Interiors Website",
    client: "Shree Ganesh Realty",
    industry: "Real Estate",
    city: "Gurgaon",
    description:
      "A Gurugram website that presents two distinct services — property advisory and turnkey home interiors — under one brand identity.",
    overviewHtml: `<p>Shree Ganesh Realty runs two related businesses: a real-estate advisory and a turnkey home-interiors service. The website's job was to keep one brand while giving each service its own clear path — 'Explore Real Estate' and 'Explore Interiors' run side by side.</p>
<p>Copy centres on considered property choices and well-planned living spaces, with WhatsApp and contact routes for both service lines.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "2", label: "Service tracks" },
      { value: "1", label: "Brand" },
    ],
    approachSteps: [
      { title: "One brand, two doors", description: "Gave real-estate advisory and interiors equal, parallel entry points from the first screen." },
      { title: "Tone-matched copy", description: "Wrote calm, advisory-led copy that suits both property guidance and interior delivery." },
      { title: "Shared contact spine", description: "One WhatsApp and contact backbone serves both service tracks." },
    ],
    results: [
      { value: "Live", label: "Production website", description: "Public site at shriganeshrealty.com." },
      { value: "2", label: "Parallel journeys", description: "Real-estate advisory and interiors paths." },
      { value: "2", label: "Contact channels", description: "Contact form and WhatsApp." },
    ],
    keyFeatures: [
      "Dual service entry points (real estate / interiors)",
      "Advisory-led copy and sectioning",
      "WhatsApp and contact routes",
      "Unified brand presentation",
    ],
    techStack: ["Custom front-end build", "WhatsApp integration"],
    deliverables: [
      "Responsive dual-service website",
      "Two service-specific journeys",
      "Shared contact and WhatsApp spine",
    ],
    websiteUrl: "https://shriganeshrealty.com/",
    image: "/images/portfolio/shree-ganesh-realty/desktop.webp",
    mobileImage: "/images/portfolio/shree-ganesh-realty/mobile.webp",
    imageAlt: "Shree Ganesh Realty homepage offering real estate advisory and interiors",
    portfolioSlug: "shree-ganesh-realty",
    relatedService: { label: "Real Estate Website Package", href: "/real-estate-website-development" },
    format: "full",
    featured: false,
    attribution: PREV,
    seo: {
      title: "Shree Ganesh Realty — Dual-Service Website Case Study",
      description: "One brand, two services: a Gurugram site splitting property advisory and turnkey interiors into parallel journeys.",
    },
  },

  /* ═══════════ INTERIOR DESIGN & BUSINESS ═══════════ */

  {
    slug: "dream-home-interio-website",
    title: "Dream Home Interio — Interior Studio Website",
    client: "Dream Home Interio",
    industry: "Interior Design",
    city: "Gurugram",
    description:
      "An interior design website organised around room-by-room services, featured projects and a free-consultation enquiry flow.",
    overviewHtml: `<p>Dream Home Interio is a Gurugram interior design studio. The website is structured the way homeowners actually shop for interiors — by room and by home size — with clear starting points for 1, 2 and 3 BHK homes.</p>
<p>Conversion runs through a 'Book Free Consultation' path backed by WhatsApp, plus an estimate CTA for visitors closer to a decision.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "3", label: "BHK starting points" },
      { value: "2", label: "Enquiry routes" },
    ],
    approachSteps: [
      { title: "Room-based IA", description: "Structured services room-by-room rather than as a generic capability list." },
      { title: "Entry-point copy", description: "Wrote 'starting point' framing for 1/2/3 BHK homes to lower the commitment barrier." },
      { title: "Two-tier CTA", description: "Paired a free-consultation offer with a get-estimate path for warmer leads." },
      { title: "Proof via projects", description: "Showed selected interior projects to make the style tangible." },
    ],
    results: [
      { value: "Live", label: "Production website", description: "Public site at dreamhomeinterio.in." },
      { value: "3", label: "Entry packages", description: "Clear starting points for 1, 2 and 3 BHK homes." },
      { value: "2", label: "CTAs", description: "Free consultation and estimate routes." },
    ],
    keyFeatures: [
      "Room-by-room service pages",
      "BHK-based starting points",
      "Selected interior projects",
      "Free-consultation booking",
      "Estimate CTA and WhatsApp",
      "Blog for organic discovery",
    ],
    techStack: ["Custom front-end build", "WhatsApp integration"],
    deliverables: [
      "Responsive studio website",
      "Service and project sections",
      "Consultation and estimate funnels",
      "Blog module",
    ],
    websiteUrl: "https://dreamhomeinterio.in/",
    image: "/images/portfolio/dream-home-interio/desktop.webp",
    mobileImage: "/images/portfolio/dream-home-interio/mobile.webp",
    imageAlt: "Dream Home Interio homepage for a Gurugram interior design studio",
    portfolioSlug: "dream-home-interio",
    relatedService: { label: "Interior Design Websites", href: "/industries/interior-design" },
    format: "full",
    featured: true,
    attribution: PREV,
    seo: {
      title: "Dream Home Interio — Interior Design Website Case Study",
      description: "A Gurugram interior studio site built on room-by-room services, BHK starting points and a free-consultation funnel.",
    },
  },

  {
    slug: "gemfusions-store",
    title: "GemFusions — Gemstones & Spiritual Jewellery Storefront",
    client: "GemFusions",
    industry: "E-commerce",
    description:
      "An online storefront for lab-certified gemstones, rudraksha and spiritual jewellery with category browsing, cart and astrology consultation.",
    overviewHtml: `<p>GemFusions sells gemstones, rudraksha beads and spiritual jewellery online. The storefront is organised by product category — gemstones, bracelets, malas — with best-seller and featured-collection merchandising on the homepage.</p>
<p>The site doubles as a service channel too: astrology consultation sits alongside the shop, and customer accounts, shipping and refund policies are all live.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "3", label: "Product categories" },
      { value: "2", label: "Revenue channels" },
    ],
    approachSteps: [
      { title: "Category-first merchandising", description: "Led the homepage with shop-by-category, best sellers and featured collections." },
      { title: "Guided buying", description: "Added a 'not sure which gemstone' path that routes shoppers to consultation." },
      { title: "Commerce essentials", description: "Included cart, customer accounts, shipping and refund policy pages." },
      { title: "Trust signals", description: "Highlighted certification and 7-day returns in the announcement bar." },
    ],
    results: [
      { value: "Live", label: "Production storefront", description: "Public site at gemfusions.co.in." },
      { value: "3", label: "Catalogue views", description: "Gemstones, bracelets and malas." },
      { value: "2", label: "Offers", description: "Shop sales plus astrology consultation." },
    ],
    keyFeatures: [
      "Shop-by-category catalogue",
      "Best sellers and featured collections",
      "Cart and customer accounts",
      "Astrology consultation channel",
      "Customer reviews section",
      "Shipping and refund policies",
    ],
    techStack: ["Swiper", "WhatsApp integration"],
    deliverables: [
      "Responsive e-commerce storefront",
      "Category merchandising",
      "Cart and account flows",
      "Consultation booking route",
      "Policy pages",
    ],
    websiteUrl: "https://gemfusions.co.in/",
    image: "/images/portfolio/gemfusions/desktop.webp",
    mobileImage: "/images/portfolio/gemfusions/mobile.webp",
    imageAlt: "GemFusions storefront homepage for gemstones and spiritual jewellery",
    portfolioSlug: "gemfusions",
    relatedService: { label: "Retail & E-commerce Solutions", href: "/industries/retail-ecommerce" },
    format: "full",
    featured: true,
    attribution: PREV,
    seo: {
      title: "GemFusions — E-commerce Storefront Case Study",
      description: "An online storefront for gemstones and spiritual jewellery with categories, cart, accounts and consultation.",
    },
  },

  {
    slug: "inoovate-home-interior-website",
    title: "Inoovate Home Interior — Full-Service Interior Website",
    client: "Inoovate Home Interior",
    industry: "Interior Design",
    city: "Delhi NCR",
    description:
      "An interior design studio website with a full service catalogue, filterable project portfolio, location pages and an FAQ section.",
    overviewHtml: `<p>Inoovate Home Interior serves Delhi NCR with a broad interior offer: modular kitchens, bedroom and living-room design, office interiors, bathroom design, false ceiling and lighting, plus turnkey solutions.</p>
<p>The site pairs that catalogue with a project portfolio filterable by residential and commercial work, dedicated location pages for Gurgaon, Noida, Delhi and Faridabad, and an FAQ to answer common objections.</p>`,
    publishedAt: "2026-12-06",
    heroMetrics: [
      { value: "7+", label: "Service lines" },
      { value: "4+", label: "Location pages" },
    ],
    approachSteps: [
      { title: "Service-depth architecture", description: "Gave every service line its own destination so each can rank and convert independently." },
      { title: "Portfolio filtering", description: "Organised projects under residential and commercial filters." },
      { title: "Local coverage", description: "Built location sections across the NCR service area." },
      { title: "Objection handling", description: "Closed with testimonials and an FAQ for high-intent visitors." },
    ],
    results: [
      { value: "Live", label: "Production website", description: "Public site at inoovatehomeinterior.in." },
      { value: "7", label: "Named services", description: "Kitchen, bedroom, office, living, bathroom, ceiling, turnkey." },
      { value: "2", label: "Portfolio filters", description: "Residential and commercial projects." },
    ],
    keyFeatures: [
      "Full service catalogue (7+ services)",
      "Filterable project portfolio",
      "NCR location pages",
      "Client testimonials",
      "FAQ section",
      "Consultation CTA and WhatsApp",
    ],
    techStack: ["Bootstrap", "jQuery", "GSAP", "WhatsApp integration", "Google tag (gtag)"],
    deliverables: [
      "Responsive studio website",
      "Service catalogue pages",
      "Portfolio with category filters",
      "Location sections",
      "Testimonials and FAQ",
    ],
    websiteUrl: "https://inoovatehomeinterior.in/",
    image: "/images/portfolio/inoovate-home-interior/desktop.webp",
    mobileImage: "/images/portfolio/inoovate-home-interior/mobile.webp",
    imageAlt: "Inoovate Home Interior homepage for a Delhi NCR interior design studio",
    portfolioSlug: "inoovate-home-interior",
    relatedService: { label: "Interior Design Websites", href: "/industries/interior-design" },
    format: "full",
    featured: false,
    attribution: PREV,
    seo: {
      title: "Inoovate Home Interior — Interior Website Case Study",
      description: "A Delhi NCR interior website with a full service catalogue, filterable portfolio, location pages and FAQ.",
    },
  },
];

export const publishedCaseStudies: CaseStudy[] = caseStudies.filter((c) => !c.draft);

export const featuredCaseStudies: CaseStudy[] = publishedCaseStudies.filter((c) => c.featured);

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return publishedCaseStudies.find((c) => c.slug === slug);
}
