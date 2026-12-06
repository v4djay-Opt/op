import { Hero } from "@/components/sections/Hero";
import { ServicesStrip } from "@/components/sections/ServicesStrip";
import { StatsRow } from "@/components/sections/StatsRow";
import { Industries } from "@/components/sections/Industries";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { RealEstatePromo } from "@/components/sections/RealEstatePromo";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Testimonials } from "@/components/sections/Testimonials";
import { IntegrationsGrid } from "@/components/sections/IntegrationsGrid";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { FAQ } from "@/components/sections/FAQ";
import { CTABanner } from "@/components/sections/CTABanner";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { SITE_URL } from "@/lib/site";
import { publishedPosts } from "@/lib/data/posts";
import { featuredProjects } from "@/lib/data/portfolio";
import { featuredCaseStudies } from "@/lib/data/case-studies";
import { homeFaqs } from "@/lib/data/faqs";
import type { CaseStudyCard } from "@/components/sections/CaseStudies";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Optimax Studio | Website Development & Custom Software Solutions",
  },
  description:
    "Professional website development, custom web applications and digital solutions. Building technology since 2019, with experience delivering 250+ websites and 8+ large-scale applications.",
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Optimax Studio",
      "@id": `${SITE_URL}/#organization`,
      url: SITE_URL,
      logo: `${SITE_URL}/web-app-manifest-512x512.png`,
      description:
        "Professional website development, custom web applications and digital solutions. Team experience in technology since 2019, with 250+ websites and 8+ large-scale applications delivered.",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-89570-79052",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [
        "https://x.com/optimaxstudio",
        "https://www.linkedin.com/company/optimaxstudio/",
        "https://www.instagram.com/optimaxstudioin/",
        "https://www.facebook.com/OptimaxStudio.IN",
      ],
    },
    {
      "@type": "WebSite",
      name: "Optimax Studio",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  const cases: CaseStudyCard[] = featuredCaseStudies.map((c) => ({
    client: c.client,
    industry: c.industry,
    result: c.result ?? "",
    metric: c.metric ?? "",
    description: c.description,
    href: `/case-studies/${c.slug}`,
    image: c.image,
  }));
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
      >
        {JSON.stringify(jsonLd)}
      </script>
      <LocalBusinessSchema />
      <Hero />
      <ServicesStrip />
      <StatsRow />
      <Industries />
      <SelectedWork projects={featuredProjects} />
      <RealEstatePromo />
      <CaseStudies cases={cases} />
      <Testimonials />
      <FAQ items={homeFaqs} />
      <IntegrationsGrid />
      <BlogPreview posts={publishedPosts} />
      <CTABanner />
    </>
  );
}
