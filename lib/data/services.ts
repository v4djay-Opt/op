import type { Seo } from "@/lib/seo";

export interface Service {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  whatWeDo: string[];
  process: { step: number; title: string; description: string }[];
  stats: { value: string; label: string };
  relatedCaseStudy?: string;
  relatedLinks?: { href: string; label: string }[];
  faqs: { question: string; answer: string }[];
  modifiedAt?: string;
  seo?: Seo;
}

export const services: Service[] = [
  {
    slug: "web-design-development",
    relatedLinks: [
      { href: "/blog/website-development-cost-india", label: "Website Development Cost in India: How to Budget for a Business Website" },
      { href: "/blog/choose-web-development-company", label: "How to Choose a Website Development Company for Your Business" },
      { href: "/blog/website-redesign-cost", label: "Website Redesign Cost: What to Fix Before Rebuilding Your Site" },
      { href: "/blog/seo-friendly-website-design", label: "SEO-Friendly Website Design: A Checklist Before Launch" },
    ],
    name: "Web Design & Development",
    tagline: "Professional Websites Built Around Your Business",
    icon: "Globe",
    description:
      "Custom, high-performance websites built with modern frameworks. From landing pages to full-scale web applications, we design experiences aligned with your business goals.",
    whatWeDo: [
      "Custom UI/UX design tailored to your brand and audience",
      "Responsive development for all devices and screen sizes",
      "Performance optimization for Core Web Vitals and search engine optimization",
      "CMS integration (Sanity, WordPress, or custom)",
    ],
    process: [
      {
        step: 1,
        title: "Discovery",
        description:
          "We analyze your business, competitors, and target audience.",
      },
      {
        step: 2,
        title: "Design",
        description:
          "Wireframes and high-fidelity mockups with your feedback.",
      },
      {
        step: 3,
        title: "Develop",
        description:
          "Clean, scalable code with best practices.",
      },
      {
        step: 4,
        title: "Launch & Optimize",
        description:
          "Deploy, monitor, and continuously improve performance.",
      },
    ],
    stats: { value: "250+", label: "Websites Delivered" },
    faqs: [
      {
        question: "How long does a typical website project take?",
        answer:
          "Most projects are delivered within 4-8 weeks depending on complexity and scope.",
      },
      {
        question: "Do you offer ongoing maintenance?",
        answer:
          "Yes, we offer monthly retainer packages that include updates, security patches, and performance monitoring.",
      },
      {
        question: "Can you redesign my existing website?",
        answer:
          "Absolutely. We specialize in redesigns that improve UX, performance, and conversion rates while preserving search engine optimization value.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    relatedLinks: [
      { href: "/blog/google-ads-vs-facebook-ads", label: "Google Ads vs Facebook Ads: Which Fits Your Business Enquiry Goal?" },
      { href: "/blog/landing-page-optimization", label: "Landing Page Optimization: Improve the Path from Visit to Enquiry" },
      { href: "/blog/real-estate-lead-generation-website", label: "Real Estate Lead Generation: Connect Your Website to the Sales Process" },
    ],
    name: "Digital Marketing",
    tagline: "Campaigns Focused on Your Business Objectives",
    icon: "TrendingUp",
    description:
      "Strategic digital marketing across search, social, and display networks — planned carefully, tracked transparently and reported clearly.",
    whatWeDo: [
      "PPC campaign management (Google Ads, Meta Ads)",
      "Conversion rate optimization and A/B testing",
      "Email marketing automation and drip sequences",
      "Analytics setup, reporting, and actionable insights",
    ],
    process: [
      {
        step: 1,
        title: "Audit",
        description:
          "Deep dive into your current marketing funnel and data.",
      },
      {
        step: 2,
        title: "Strategy",
        description:
          "Build a channel mix and budget allocation plan.",
      },
      {
        step: 3,
        title: "Execute",
        description:
          "Launch campaigns with precise targeting and creatives.",
      },
      {
        step: 4,
        title: "Scale",
        description:
          "Optimize based on real data and scale what works.",
      },
    ],
    stats: { value: "Data-Informed", label: "Campaign Management" },
    faqs: [
      {
        question: "What is your minimum ad spend?",
        answer:
          "We recommend starting with at least Rs. 50,000/month to gather meaningful data. Advertising spend is billed separately from management fees.",
      },
      {
        question: "How soon will I see results?",
        answer:
          "Paid campaigns start generating data quickly, though meaningful optimization typically takes a few weeks. Organic strategies take longer and depend on budget, competition and audience.",
      },
      {
        question: "Do you handle creative design for ads?",
        answer:
          "Yes, our in-house team creates ad creatives, landing pages, and email templates.",
      },
    ],
  },
  {
    slug: "social-media-management",
    relatedLinks: [
      { href: "/blog/social-media-management-cost", label: "Social Media Management Cost in India: Compare Scope, Not Post Count" },
      { href: "/blog/google-ads-vs-facebook-ads", label: "Google Ads vs Facebook Ads: Which Fits Your Business Enquiry Goal?" },
      { href: "/blog/landing-page-optimization", label: "Landing Page Optimization: Improve the Path from Visit to Enquiry" },
    ],
    name: "Social Media Management",
    tagline: "Build a Brand People Love and Remember",
    icon: "Share2",
    description:
      "End-to-end social media management from content creation to community engagement — keeping your brand consistent, professional and active.",
    whatWeDo: [
      "Content calendar planning and creation",
      "Reels, graphics, and copywriting",
      "Community management and response handling",
      "Influencer outreach and collaboration",
    ],
    process: [
      {
        step: 1,
        title: "Brand Voice",
        description:
          "Define tone, style, and content pillars for your brand.",
      },
      {
        step: 2,
        title: "Create",
        description:
          "Produce scroll-stopping content consistently.",
      },
      {
        step: 3,
        title: "Publish",
        description:
          "Schedule and post at optimal times for your audience.",
      },
      {
        step: 4,
        title: "Engage",
        description:
          "Respond to comments, DMs, and build community loyalty.",
      },
    ],
    stats: { value: "Strategic", label: "Social Media Management" },
    faqs: [
      {
        question: "Which platforms do you manage?",
        answer:
          "Instagram, Facebook, LinkedIn, X (Twitter), and YouTube Shorts.",
      },
      {
        question: "How many posts per week?",
        answer:
          "We typically create 12-20 pieces of content per week depending on your package.",
      },
      {
        question: "Will I approve content before it goes live?",
        answer:
          "Yes, every piece of content is shared for approval before publishing.",
      },
    ],
  },
  {
    slug: "crm-custom-portals",
    relatedLinks: [
      { href: "/blog/custom-crm-development", label: "Custom CRM Development: When Should Your Business Build Its Own CRM?" },
      { href: "/blog/custom-software-development-cost", label: "Custom Software Development Cost in India: How to Scope a Reliable Estimate" },
      { href: "/blog/web-portal-development-guide", label: "Web Portal Development: A Practical Guide to Roles and Workflows" },
    ],
    name: "CRM & Custom Portals",
    tagline: "Software That Works Exactly How Your Business Does",
    icon: "Database",
    description:
      "Tailored CRMs and business portals that automate workflows, track leads, and give you real-time visibility into operations.",
    whatWeDo: [
      "Custom CRM development with your exact workflow",
      "Lead tracking, pipeline management, and automation",
      "Employee and vendor portal development",
      "Integration with existing tools (WhatsApp, Email, Payment)",
    ],
    process: [
      {
        step: 1,
        title: "Map",
        description:
          "Document your current workflow and pain points.",
      },
      {
        step: 2,
        title: "Design",
        description:
          "Build wireframes for the CRM/portal user flows.",
      },
      {
        step: 3,
        title: "Build",
        description:
          "Develop with scalable architecture and security.",
      },
      {
        step: 4,
        title: "Train & Deploy",
        description:
          "Onboard your team and go live with support.",
      },
    ],
    stats: { value: "8+", label: "Large-Scale Apps Delivered" },
    faqs: [
      {
        question: "Can the CRM integrate with WhatsApp?",
        answer:
          "Yes, we offer full WhatsApp Business API integration for lead capture and follow-ups.",
      },
      {
        question: "Is the data secure?",
        answer:
          "Absolutely. We implement role-based access control, encrypted storage, and regular backups.",
      },
      {
        question: "How long does CRM development take?",
        answer:
          "Typical CRM projects take 6-12 weeks depending on features and integrations.",
      },
    ],
  },
  {
    slug: "search-engine-optimization",
    relatedLinks: [
      { href: "/blog/seo-services-cost-india", label: "SEO Services Cost in India: What Should a Monthly Package Include?" },
      { href: "/blog/seo-friendly-website-design", label: "SEO-Friendly Website Design: A Checklist Before Launch" },
      { href: "/blog/local-seo-small-business", label: "Local SEO for Small Businesses: A Gurugram and Delhi NCR Checklist" },
    ],
    name: "Search Engine Optimization",
    tagline: "Practical SEO for Discoverability & Organic Growth",
    icon: "Search",
    description:
      "Technical search optimization, content strategy and authority building that improves discoverability, site health and organic search foundations.",
    whatWeDo: [
      "Technical SEO audits and site health fixes",
      "Keyword research and content strategy",
      "On-page optimization and schema markup",
      "Backlink building and authority development",
    ],
    process: [
      {
        step: 1,
        title: "Audit",
        description:
          "Comprehensive technical and content search engine optimization audit.",
      },
      {
        step: 2,
        title: "Fix",
        description:
          "Resolve technical issues, improve site speed, and structure.",
      },
      {
        step: 3,
        title: "Create",
        description:
          "Publish optimized content targeting high-intent keywords.",
      },
      {
        step: 4,
        title: "Authority",
        description:
          "Build quality backlinks and monitor rankings.",
      },
    ],
    stats: { value: "Practical", label: "Search Optimization" },
    faqs: [
      {
        question: "How long until I see search engine optimization results?",
        answer:
          "Timelines vary by competition and starting baseline — most projects see measurable improvement within a few months of consistent work.",
      },
      {
        question: "Do you guarantee page one rankings?",
        answer:
          "No ethical agency can guarantee rankings. We guarantee transparent reporting and best-practice execution.",
      },
      {
        question: "Do you handle local search engine optimization?",
        answer:
          "Yes, we optimize Google Business Profiles, local citations, and location-based content.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
