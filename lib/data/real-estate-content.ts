/**
 * Real estate campaign — section content.
 * Copy lives here so components stay layout-only.
 */
import {
  Building2,
  MapPin,
  Search,
  Image as ImageIcon,
  Layers,
  FileDown,
  ShieldCheck,
  MessageCircle,
  CalendarCheck,
  Smartphone,
  Inbox,
  Megaphone,
  Gauge,
  KeyRound,
  Compass,
  BadgeCheck,
  IndianRupee,
  Headset,
  Users,
  Briefcase,
  Landmark,
  Building,
  LayoutGrid,
  Filter,
  ClipboardList,
  PencilRuler,
  Rocket,
  PackageCheck,
  type LucideIcon,
} from "lucide-react";

/* ── Hero ─────────────────────────────────────────────────────────────── */

export const HERO = {
  eyebrow: "Website Development for Real Estate Professionals",
  titleA: "Premium Real Estate Websites",
  titleAccent: "Built for Your Business Growth.",
  description:
    "Professional, mobile-responsive and enquiry-focused websites for Real Estate Brokers, Channel Partners, Builders and Developers.",
  priceLabel: "Starting at ₹9,999",
  benefits: [
    "Premium Real Estate Website Design",
    "Property Listings & Project Pages",
    "WhatsApp & Lead Enquiry Integration",
    "1-Year Domain & Hosting Included",
    "Mobile Responsive & SEO-Friendly",
  ],
  primaryCta: "Get My Website",
  secondaryCta: "Explore Live Portfolio",
};

/* ── Trust strip ──────────────────────────────────────────────────────── */

export const TRUST_ITEMS: { icon: LucideIcon; label: string }[] = [
  { icon: Building2, label: "Real Estate Focused" },
  { icon: BadgeCheck, label: "Premium Website Design" },
  { icon: IndianRupee, label: "Transparent Pricing" },
  { icon: Smartphone, label: "Mobile-First Development" },
  { icon: Headset, label: "Dedicated Technical Support" },
];

/* ── Customer segments ────────────────────────────────────────────────── */

export const SEGMENTS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Users,
    title: "Real Estate Brokers & Agents",
    description:
      "Professional websites to showcase properties and receive direct customer enquiries.",
  },
  {
    icon: Briefcase,
    title: "Channel Partners & Consultants",
    description:
      "Dynamic websites to showcase multiple projects and manage property enquiries.",
  },
  {
    icon: Landmark,
    title: "Builders & Developers",
    description:
      "Premium corporate websites with project showcases, brochures, floor plans and site visit enquiries.",
  },
  {
    icon: Building,
    title: "Real Estate Enterprises",
    description:
      "Advanced digital solutions with property management, marketing integrations and scalable functionality.",
  },
];

/* ── Website features ─────────────────────────────────────────────────── */

export const FEATURES: { icon: LucideIcon; label: string }[] = [
  { icon: LayoutGrid, label: "Property Listing Management" },
  { icon: FileDown, label: "Property Detail Pages" },
  { icon: Filter, label: "Property Search & Filters" },
  { icon: ImageIcon, label: "Project Image Galleries" },
  { icon: Layers, label: "Floor Plans & Amenities" },
  { icon: FileDown, label: "Brochure Downloads" },
  { icon: ShieldCheck, label: "RERA Information Sections" },
  { icon: MapPin, label: "Google Maps Integration" },
  { icon: MessageCircle, label: "WhatsApp Enquiries" },
  { icon: CalendarCheck, label: "Site Visit Enquiry Forms" },
  { icon: Smartphone, label: "Mobile Responsive Design" },
  { icon: Inbox, label: "Lead Management" },
  { icon: Megaphone, label: "Marketing Tracking Integrations" },
  { icon: Search, label: "SEO-Friendly Architecture" },
  { icon: KeyRound, label: "Secure Admin Dashboard" },
  { icon: Gauge, label: "Performance Optimization" },
];

export const FEATURES_NOTE =
  "Advanced features depend on the selected website package — compare packages below to see what is included.";

/* ── Why Optimax ──────────────────────────────────────────────────────── */

export const WHY_CHOOSE: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Building2,
    title: "Real Estate-Focused Development",
    description: "Websites structured around listings, projects and enquiries — not generic templates.",
  },
  {
    icon: BadgeCheck,
    title: "Premium Website Design",
    description: "Polished, professional presentation that reflects the quality of your properties.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    description: "Fixed packages with clear scope. No hidden fees, no surprise invoices.",
  },
  {
    icon: ClipboardList,
    title: "Structured Delivery Process",
    description: "Defined milestones from kickoff to launch, with revision rounds built in.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Experience",
    description: "Designed for the phone-first property buyer, on every screen size.",
  },
  {
    icon: MessageCircle,
    title: "Enquiry-Focused Architecture",
    description: "WhatsApp, call and form enquiries built into every page layout.",
  },
  {
    icon: Compass,
    title: "Scalable Technology",
    description: "Start small and upgrade packages as your listings and projects grow.",
  },
  {
    icon: Headset,
    title: "Post-Launch Technical Support",
    description: "Included support window on every package, with maintenance plans available.",
  },
];

/* ── Process ──────────────────────────────────────────────────────────── */

export const PROCESS_STEPS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: PackageCheck,
    title: "Choose Your Package",
    description: "Pick the website package that fits your business — or ask us for a recommendation.",
  },
  {
    icon: ClipboardList,
    title: "Share Your Business & Property Details",
    description: "Send your logo, property details, images, brochures and RERA information.",
  },
  {
    icon: PencilRuler,
    title: "Design, Develop & Review",
    description: "We build your website and refine it together through included revision rounds.",
  },
  {
    icon: Rocket,
    title: "Approve & Launch",
    description: "Approve the final build and we deploy your website with domain and hosting.",
  },
];

/* ── Pricing terms ────────────────────────────────────────────────────── */

export const PRICING_TERMS: string[] = [
  "Applicable taxes are additional.",
  "Standard domain and hosting included for 1 year.",
  "Hosting is subject to resource limits.",
  "Premium domains and paid third-party services are extra.",
  "Property detail pages are counted separately from standard website pages.",
  "Delivery starts after advance payment and receipt of complete project content.",
  "Client provides accurate property details, images, brochures and applicable RERA information.",
  "Technical support covers bugs within delivered scope.",
  "Additional features are chargeable.",
  "Full CRM, ERP and marketplace development are excluded.",
  "50% advance payment. Remaining 50% before final deployment.",
];

/* ── Enquiry form ─────────────────────────────────────────────────────── */

export const BUSINESS_TYPES = [
  "Real Estate Broker",
  "Real Estate Agent",
  "Channel Partner",
  "Property Consultant",
  "Builder",
  "Developer",
  "Real Estate Company",
  "Other",
];

/** Default WhatsApp enquiry message (no package selected). */
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Optimax Studio, I am interested in getting a professional real estate website developed. Please share the available packages.";
