"use client";

import { useState, type ComponentType } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { isCampaignPath, BUSINESS } from "@/lib/site";
import { siteProjects } from "@/lib/data/portfolio";
import { publishedCaseStudies } from "@/lib/data/case-studies";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Users,
} from "lucide-react";

const services = [
  { label: "Real Estate Websites", href: "/real-estate-website-development" },
  { label: "Web Design & Development", href: "/services/web-design-development" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Social Media Management", href: "/services/social-media-management" },
  { label: "CRM & Custom Portals", href: "/services/crm-custom-portals" },
  { label: "Search Engine Optimization", href: "/services/search-engine-optimization" },
];

const industries = [
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Schools & Education", href: "/industries/schools-education" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Fitness & Gym", href: "/industries/fitness-gym" },
  { label: "Interior Design", href: "/industries/interior-design" },
  { label: "Retail & E-commerce", href: "/industries/retail-ecommerce" },
  { label: "Corporate", href: "/industries/corporate" },
];

const socials = [
  {
    label: "X (Twitter)",
    href: "https://x.com/optimaxstudio",
    svg: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/optimaxstudio/",
    svg: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/optimaxstudioin/",
    svg: (
      <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/OptimaxStudio.IN",
    svg: (
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    ),
  },
];

const WHATSAPP_SVG = (
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
);

const DARK_CARD =
  "relative overflow-hidden rounded-[24px] border border-[#F5F2EC]/15 bg-gradient-to-br from-[#103E30] to-[#0C3328] p-5 md:p-8";
const CREAM_CARD =
  "relative overflow-hidden rounded-[24px] border border-[#0A3024]/10 bg-[#F5F2EC] p-5 md:p-8";

function CardHeading({ title, icon: Icon, dark = true }: { title: string; icon: ComponentType<{ className?: string }>; dark?: boolean }) {
  return (
    <div className="mb-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className={`font-display text-[26px] md:text-[28px] font-semibold leading-tight ${dark ? "text-[#F5F2EC]" : "text-[#0A3024]"}`}>
          {title}
        </h3>
        <Icon className="h-6 w-6 shrink-0 text-[#E8A838]" aria-hidden="true" />
      </div>
      <span className="mt-3 block h-[3px] w-10 rounded-full bg-[#E8A838]" aria-hidden="true" />
    </div>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-2 rounded-md py-[7px] text-[14.5px] text-[#F5F2EC]/75 transition-colors hover:text-[#E8C96A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/60"
    >
      {label}
      <ChevronRight
        className="h-3.5 w-3.5 shrink-0 text-[#E8A838]/45 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#E8A838]"
        aria-hidden="true"
      />
    </Link>
  );
}

export function Footer() {
  const pathname = usePathname();
  const [marqueePaused, setMarqueePaused] = useState(false);

  /* Campaign landing pages render their own footer */
  if (isCampaignPath(pathname)) return null;

  /* Only surface Portfolio / Case Studies while they have published content. */
  const companyLinks = [
    { label: "About Us", href: "/about" },
    ...(siteProjects.length
      ? [{ label: "Our Work (Portfolio)", href: "/portfolio" }]
      : []),
    ...(publishedCaseStudies.length
      ? [{ label: "Case Studies", href: "/case-studies" }]
      : []),
    { label: "Blog", href: "/blog" },
    { label: "Pricing", href: "/pricing" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0B3628]">
      {/* ── Giant animated background marquee ─────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 select-none overflow-hidden md:top-14"
      >
        <div
          className={`footer-marquee-track${marqueePaused ? " footer-marquee-paused" : ""}`}
        >
          {[0, 1].map((group) => (
            <div key={group} className="shrink-0 whitespace-nowrap">
              <span
                className="inline-block pr-16 font-display font-semibold leading-none text-[#F5F2EC]"
                style={{ fontSize: "clamp(80px, 15vw, 210px)", opacity: 0.06 }}
              >
                Optimax Studio
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Pause control for the continuous marquee (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={() => setMarqueePaused((p) => !p)}
        aria-pressed={marqueePaused}
        aria-label={
          marqueePaused ? "Resume background animation" : "Pause background animation"
        }
        className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F2EC]/20 text-[#F5F2EC]/50 transition-colors hover:border-[#E8C96A]/60 hover:text-[#E8C96A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/70"
      >
        {marqueePaused ? (
          <Play className="h-3.5 w-3.5" />
        ) : (
          <Pause className="h-3.5 w-3.5" />
        )}
      </button>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-6 pt-20 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid gap-4 md:gap-5">
          {/* ── Row 1: brand card + CTA card ─────────────────────────── */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            {/* Brand card */}
            <div className={`${DARK_CARD} flex flex-col md:col-span-5 lg:col-span-4`}>
              {/* Decorative wave arcs — bottom right */}
              <svg
                viewBox="0 0 200 200"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-6 h-44 w-44"
              >
                {[50, 75, 100, 125, 150].map((r) => (
                  <circle
                    key={r}
                    cx="200"
                    cy="200"
                    r={r}
                    fill="none"
                    stroke="#E8C96A"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>

              <Link href="/" className="relative z-10 inline-flex items-center gap-1.5 self-start">
                <Image
                  src="/images/logo.png"
                  alt="Optimax Studio"
                  width={140}
                  height={40}
                  className="h-9 w-auto object-contain brightness-0 invert"
                />
              </Link>

              <p className="relative z-10 mt-5 max-w-sm text-sm leading-relaxed text-[#F5F2EC]/70">
                Optimax Studio provides professional website development,
                custom web applications and digital solutions — backed by
                team experience in technology since 2019.
              </p>

              <div className="relative z-10 mt-auto flex items-center gap-3 pt-8">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#F5F2EC]/25 text-[#F5F2EC]/80 transition-all duration-200 hover:border-[#E8C96A] hover:bg-[#E8A838]/15 hover:text-[#E8C96A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/70"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      {s.svg}
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div className={`${CREAM_CARD} flex flex-col justify-center md:col-span-7 lg:col-span-8`}>
              {/* Architectural artwork — right side, decorative */}
              <svg
                viewBox="0 0 340 320"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-auto md:block"
              >
                <ellipse cx="170" cy="300" rx="150" ry="12" fill="#0A3024" opacity="0.05" />
                <rect x="30" y="130" width="72" height="170" rx="8" fill="#D9BE8A" opacity="0.45" />
                {[0, 1, 2].map((i) => (
                  <rect key={i} x={48} y={150 + i * 42} width="14" height="20" rx="2" fill="#F5F2EC" opacity="0.8" />
                ))}
                {[0, 1, 2].map((i) => (
                  <rect key={`w${i}`} x={72} y={150 + i * 42} width="14" height="20" rx="2" fill="#F5F2EC" opacity="0.8" />
                ))}
                <rect x="118" y="70" width="84" height="230" rx="8" fill="#C9AB72" opacity="0.5" />
                {[0, 1, 2, 3].map((i) => (
                  <rect key={i} x={136} y={92 + i * 46} width="16" height="22" rx="2" fill="#F5F2EC" opacity="0.8" />
                ))}
                {[0, 1, 2, 3].map((i) => (
                  <rect key={`t${i}`} x={164} y={92 + i * 46} width="16" height="22" rx="2" fill="#F5F2EC" opacity="0.8" />
                ))}
                <path d="M220 300V160a50 50 0 0 1 100 0v140Z" fill="#E8C96A" opacity="0.4" />
                <path d="M238 300V176a32 32 0 0 1 64 0v124Z" fill="#F5F2EC" opacity="0.55" />
                <circle cx="270" cy="72" r="28" fill="#E8A838" opacity="0.45" />
              </svg>

              <div className="relative z-10 md:max-w-[62%]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2D6A4F]">
                  Let&apos;s Build Your Next Project
                </p>
                <h2 className="mt-3 font-display text-[34px] font-semibold leading-[1.1] text-[#0A3024] md:text-[40px] lg:text-[46px]">
                  Ready to Grow Your Business Online?
                </h2>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#0A3024]/70">
                  Get a free consultation and discover the right digital
                  solution for your business.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B3628] px-6 py-3.5 text-sm font-semibold text-[#F5F2EC] transition-colors hover:bg-[#0A3024] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838] focus-visible:ring-offset-2"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Book Free Consultation
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#0B3628]/35 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#0B3628] transition-colors hover:bg-[#0B3628]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Get a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── Row 2: four bento cards ──────────────────────────────── */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {/* Services */}
            <nav aria-label="Footer services" className={`${DARK_CARD} h-full`}>
              <CardHeading title="Our Services" icon={Layers} />
              <ul className="space-y-1.5">
                {services.map((service) => (
                  <li key={service.href}>
                    <FooterLink href={service.href} label={service.label} />
                  </li>
                ))}
              </ul>
            </nav>

            {/* Industries */}
            <nav aria-label="Footer industries" className={`${DARK_CARD} h-full`}>
              <CardHeading title="Industries We Serve" icon={LayoutGrid} />
              <ul className="space-y-1.5">
                {industries.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav aria-label="Footer company" className={`${DARK_CARD} h-full`}>
              <CardHeading title="Company" icon={Users} />
              <ul className="space-y-1.5">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className={`${CREAM_CARD} flex h-full flex-col`}>
              <div className="mb-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[26px] font-semibold leading-tight text-[#0A3024] md:text-[28px]">
                    Get in Touch
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8A838]/20">
                    <MapPin className="h-5 w-5 text-[#0B3628]" aria-hidden="true" />
                  </span>
                </div>
                <span className="mt-3 block h-[3px] w-10 rounded-full bg-[#E8A838]" aria-hidden="true" />
              </div>

              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8A838]/15">
                    <Mail className="h-4 w-4 text-[#0B3628]" aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-sm font-medium text-[#0A3024] transition-colors hover:text-[#2D6A4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/70 rounded-sm"
                  >
                    {BUSINESS.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8A838]/15">
                    <Phone className="h-4 w-4 text-[#0B3628]" aria-hidden="true" />
                  </span>
                  <a
                    href={BUSINESS.phoneHref}
                    className="whitespace-nowrap text-sm font-medium text-[#0A3024] transition-colors hover:text-[#2D6A4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/70 rounded-sm"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8A838]/15">
                    <MapPin className="h-4 w-4 text-[#0B3628]" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-[#0A3024]/80">
                    {BUSINESS.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
              </ul>

              <div className="mt-auto border-t border-[#0A3024]/10 pt-5">
                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0B3628] px-5 py-3.5 text-sm font-semibold text-[#F5F2EC] transition-colors hover:bg-[#0A3024] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838] focus-visible:ring-offset-2"
                >
                  <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {WHATSAPP_SVG}
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Legal bar ────────────────────────────────────────────── */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#F5F2EC]/10 pt-6 sm:flex-row">
          <p className="text-sm text-[#F5F2EC]/50">
            © {new Date().getFullYear()} Optimax Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm text-[#F5F2EC]/55 transition-colors hover:text-[#E8C96A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/60 rounded-sm"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-[#F5F2EC]/55 transition-colors hover:text-[#E8C96A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/60 rounded-sm"
            >
              Terms
            </Link>
            <a
              href="/sitemap.xml"
              className="text-sm text-[#F5F2EC]/55 transition-colors hover:text-[#E8C96A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A838]/60 rounded-sm"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
