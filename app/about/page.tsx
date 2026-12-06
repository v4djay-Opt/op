import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { FadeIn } from "@/components/ui/FadeIn";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyOptimax } from "@/components/sections/WhyOptimax";
import {
  IconLayoutDashboard,
  IconSearch,
  IconSpeakerphone,
  IconBuilding,
  IconShoppingCart,
  IconAutomation,
} from "@tabler/icons-react";
import { Clock, Eye, Rocket, ShieldCheck, TrendingUp, Users, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Website Development & Digital Solutions",
  description:
    "Optimax Studio is a technology and digital solutions agency focused on professional website development, custom web applications and business-oriented digital services. Our team has been building digital solutions since 2019.",
  keywords:
    "website development agency, custom web applications, CRM development, real estate websites, digital marketing, SEO services, Optimax Studio",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About Us | Optimax Studio — Website Development & Digital Solutions",
    description:
      "Technology and digital solutions agency. Our team has been building digital solutions since 2019 — 250+ websites and 8+ large-scale applications delivered.",
    type: "website",
    url: `${SITE_URL}/about`,
    siteName: "Optimax Studio",
    locale: "en_IN",
  },
};

/* ── JSON-LD ── */
const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Optimax Studio",
  url: SITE_URL,
  description:
    "Technology and digital solutions agency offering professional website development, custom web applications, CRM solutions and digital marketing.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "104, GLS Crown Avenue, Wazirpur Road",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122505",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-89570-79052",
    contactType: "sales",
    areaServed: ["IN"],
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://x.com/optimaxstudio",
    "https://www.linkedin.com/company/optimaxstudio/",
    "https://www.instagram.com/optimaxstudioin/",
    "https://www.facebook.com/OptimaxStudio.IN",
  ],
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Optimax Studio",
  url: `${SITE_URL}/about`,
  mainEntity: orgSchema,
};

const services = [
  {
    title: "Web Design & Development",
    desc: "Responsive, performance-focused business websites, landing pages and website redesigns — SEO-ready from day one.",
    Icon: IconLayoutDashboard,
  },
  {
    title: "Real Estate Website Development",
    desc: "Property websites, project landing pages and enquiry systems for brokers, channel partners, builders and developers.",
    Icon: IconBuilding,
  },
  {
    title: "Custom Web Applications & CRM",
    desc: "Custom web applications, CRM solutions and business portals designed around your workflows and requirements.",
    Icon: IconAutomation,
  },
  {
    title: "E-commerce Development",
    desc: "Online stores built for speed and smooth shopping experiences, with the integrations your business needs.",
    Icon: IconShoppingCart,
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Google and Meta campaigns, technical SEO, content optimization and transparent performance reporting.",
    Icon: IconSearch,
  },
  {
    title: "Social Media & Automation",
    desc: "Content planning, publishing, brand communication and business process automation that saves manual effort.",
    Icon: IconSpeakerphone,
  },
];

const values = [
  {
    title: "Quality",
    desc: "We hold our work to a professional standard — from design details to clean, maintainable code.",
    icon: CheckCircle2,
  },
  {
    title: "Transparency",
    desc: "Clear pricing, honest timelines and straightforward communication at every step of the project.",
    icon: Eye,
  },
  {
    title: "Security",
    desc: "Secure development practices, role-based access and careful handling of your business data.",
    icon: ShieldCheck,
  },
  {
    title: "Reliability",
    desc: "Agreed milestones, dependable delivery and post-launch support you can count on.",
    icon: Clock,
  },
  {
    title: "Customer Focus",
    desc: "Every project starts with understanding your requirements — the solution is built around your business.",
    icon: Users,
  },
  {
    title: "Continuous Improvement",
    desc: "We keep refining our process, our technology and the results we deliver for every project.",
    icon: TrendingUp,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* JSON-LD */}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(aboutSchema)}
      </script>

      <PageHero
        label="Company"
        title="Building Digital Solutions Since 2019"
        subtitle="Optimax Studio is a technology and digital solutions agency focused on professional website development, custom web applications and business-oriented digital services."
        subtitleClassName="mt-4 md:mt-6 text-base md:text-lg text-muted max-w-[600px] mx-auto leading-[1.8] text-center"
        breadcrumbs={[{ label: "About" }]}
      />

      <section className="pb-24 lg:pb-32 px-4">
        <div className="mx-auto max-w-4xl">
          {/* Who We Are */}
          <FadeIn className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-6">
              Who We Are
            </h2>
            <div className="space-y-4 text-base text-muted leading-relaxed max-w-3xl">
              <p>
                Optimax Studio is a technology and digital solutions agency
                focused on professional website development, custom web
                applications and business-oriented digital services.
              </p>
              <p>
                Our team has been working in technology and website development
                since 2019, with experience delivering{" "}
                <strong>250+ websites</strong> and{" "}
                <strong>8+ large-scale applications</strong>. We combine
                thoughtful design, modern development practices and practical
                business understanding to create digital solutions aligned with
                the requirements of each client.
              </p>
              <p>
                Our expertise includes real estate websites, custom business
                portals, CRM solutions, e-commerce platforms and digital
                marketing services. Based in Gurgaon, we work with businesses
                across Delhi NCR and India — in person or fully remote.
              </p>
            </div>
          </FadeIn>

          {/* What We Do */}
          <FadeIn className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-6">
              Everything Your Brand Needs, Under One Roof
            </h2>
            <p className="text-base text-muted leading-relaxed max-w-3xl mb-6">
              We offer end-to-end digital solutions tailored to your goals —
              from your first business website to custom software built around
              your operations:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface-alt p-5"
                >
                  <item.Icon
                    className="mb-3 text-accent"
                    size={24}
                    stroke={1.5}
                  />
                  <h3 className="text-sm font-semibold text-text font-display mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Why Choose Us */}
          <FadeIn className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-6">
              Why Businesses Choose Optimax Studio
            </h2>
            <p className="text-base text-muted leading-relaxed max-w-3xl mb-6">
              We know you have options — and we don't take your trust lightly.
              Here's what we hold ourselves to on every project:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {values.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-card"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text font-display mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <WhyOptimax />

          <HowItWorks />

          {/* Our Mission */}
          <FadeIn className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-6">
              Our Mission
            </h2>
            <div className="rounded-2xl border border-border bg-surface-alt p-6 md:p-8">
              <p className="text-lg text-text font-display font-medium leading-relaxed mb-4">
                To build digital solutions that genuinely serve each client's
                business — with thoughtful design, reliable technology and
                honest communication.
              </p>
              <p className="text-base text-muted leading-relaxed">
                Whether you need a professional website, a custom business
                application or a practical digital marketing plan — Optimax
                Studio is built to deliver.
              </p>
            </div>
          </FadeIn>

          {/* Vision */}
          <FadeIn className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-6">
              Our Vision
            </h2>
            <div className="space-y-4 text-base text-muted leading-relaxed max-w-3xl">
              <p>
                We want every business — no matter how big or small — to have
                access to professional digital tools and practical technology
                that helps it operate better.
              </p>
              <p>
                From a first business website to a custom CRM or business
                portal, we believe good technology should be well-built,
                honestly priced and genuinely useful.
              </p>
            </div>
          </FadeIn>

          {/* Office */}
          <FadeIn className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-6">
              Our Office
            </h2>
            <div className="rounded-2xl border border-border overflow-hidden mb-6">
              <iframe
                title="Optimax Studio Office Location"
                src="https://maps.google.com/maps?q=104+GLS+Crown+Avenue+Wazirpur+Road+Gurugram+122505&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-surface-alt p-5">
                <h3 className="text-sm font-semibold text-text font-display mb-1">
                  Address
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  104, GLS Crown Avenue, Wazirpur Road, Gurugram — 122505
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface-alt p-5">
                <h3 className="text-sm font-semibold text-text font-display mb-1">
                  Phone
                </h3>
                <a
                  href="tel:+918957079052"
                  className="text-sm text-muted hover:text-accent transition-colors"
                >
                  +91 89570 79052
                </a>
              </div>
            </div>
          </FadeIn>

          {/* CTA */}
          <FadeIn className="mb-16">
            <div className="rounded-2xl border border-border bg-white p-8 md:p-10 shadow-card text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-text font-display mb-4">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-base text-muted leading-relaxed max-w-2xl mx-auto mb-6">
                Let's talk about your project. Whether you have a detailed brief
                or just a rough idea, we'd love to hear from you. Our team is
                friendly, responsive, and ready to help you take the next step.
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-glow"
                >
                  Get a Free Consultation
                  <Rocket className="h-5 w-5" />
                </Link>
                <Link
                  href="/services"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-alt px-8 py-4 text-base font-semibold text-text transition-all hover:bg-white hover:shadow-card"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </FadeIn>

        </div>
      </section>
    </>
  );
}
