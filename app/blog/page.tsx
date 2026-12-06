import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { publishedPosts } from "@/lib/data/posts";
import { BlogGrid } from "./BlogGrid";

export const metadata: Metadata = {
  title: "Blog — Websites, CRM and Marketing",
  description:
    "Practical buying and implementation guides for websites, real estate technology, search, CRM and digital campaigns.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = publishedPosts;

  /* Blog content is deferred to the next phase — the listing stays
   * hidden until genuine published articles exist. */
  if (!posts.length) notFound();

  return (
    <>
      <PageHero
        label="Blog"
        title="Insights for Digital Growth"
        subtitle="Actionable strategies on marketing, design, CRM, and product development."
        green
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="inner-page pt-12 md:pt-16 pb-24 lg:pb-32 px-4">
        <div className="mx-auto max-w-6xl">
          <BlogGrid posts={posts} />
        </div>
      </section>
    </>
  );
}
