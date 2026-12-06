import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { publishedCaseStudies } from "@/lib/data/case-studies";
import { CaseStudyGrid } from "./CaseStudyGrid";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "See how we have helped businesses across industries achieve measurable growth with digital solutions.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const cases = publishedCaseStudies;

  /* Case studies are deferred to the next phase — the listing stays
   * hidden until approved case studies exist. */
  if (!cases.length) notFound();

  return (
    <>
      <PageHero
        label="Results"
        title="Case Studies That Speak for Themselves"
        subtitle="Real numbers, real businesses, real impact. See how Optimax delivers measurable growth."
        green
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      <section className="inner-page pt-12 md:pt-16 pb-24 lg:pb-32 px-4">
        <div className="mx-auto max-w-6xl">
          <CaseStudyGrid cases={cases} />
        </div>
      </section>
    </>
  );
}
