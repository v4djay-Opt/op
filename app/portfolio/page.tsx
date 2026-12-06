import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { siteProjects } from "@/lib/data/portfolio";
import { cmsMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = cmsMetadata({
  path: "/portfolio",
  title: "Website Development Portfolio — Selected Work & Previous Team Projects",
  description:
    "Browse 18 real website projects delivered by the Optimax Studio team — interior design studios, real estate brands and businesses. Screenshots and live links.",
  image: "/images/portfolio/investors-first/desktop.webp",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_URL}/portfolio` },
      ],
    },
    {
      "@type": "ItemList",
      name: "Website Development Portfolio",
      numberOfItems: siteProjects.length,
      itemListElement: siteProjects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: `${SITE_URL}/portfolio#${p.slug}`,
        ...(p.websiteUrl ? { sameAs: p.websiteUrl } : {}),
      })),
    },
  ],
};

export default function PortfolioPage() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(jsonLd)}
      </script>

      <PageHero
        label="Our Work"
        title="Website Development Portfolio"
        subtitle="A selection of real websites our team has designed and delivered — interior design studios, real estate brands, and growing businesses."
        green
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      <section className="inner-page pt-12 md:pt-16 pb-24 lg:pb-32 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted">
            These projects were delivered by the Optimax Studio team under a
            previous studio brand. Each card links to the live website where it
            is still online — preview the screenshot or visit the site to see
            the real work in action.
          </p>
          <PortfolioExplorer projects={siteProjects} />
        </div>
      </section>

      <section className="px-4 pb-24 lg:pb-32">
        <BottomCTA
          title="Want a Website Like These?"
          subtitle="Book a free strategy call — we'll show you relevant examples and share a written scope and quote for your project."
        />
      </section>
    </>
  );
}
