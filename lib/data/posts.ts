import type { Seo } from "@/lib/seo";
import { readingTimeMinutes } from "@/lib/html";
import { optimaxSeoPosts } from "@/lib/data/seo-posts";

/*
 * Blog posts — managed manually in code.
 *
 * To publish a post:
 *   1. Copy the example object below into `posts`.
 *   2. Put the featured image in `public/images/blog/` and reference it
 *      as `/images/blog/<file>.jpg` (external URLs are not allowed by next/image).
 *   3. Write `bodyHtml` as HTML — <h2> headings automatically appear in the
 *      "In This Article" table of contents.
 *   4. Commit → push → redeploy.
 *
 * Keep an entry hidden with `draft: true` (excluded from /blog, sitemap,
 * homepage preview and direct URL).
 *
 * Example:
 * {
 *   slug: "why-your-business-needs-a-fast-website",
 *   title: "Why Your Business Needs a Fast Website",
 *   excerpt: "Slow sites lose leads. Here's how page speed affects conversions.",
 *   bodyHtml: "<p>Intro…</p><h2>First section</h2><p>Body…</p>",
 *   category: "Web Design",
 *   publishedAt: "2026-01-15",
 *   image: "/images/blog/fast-website.jpg",
 *   imageAlt: "Website speed test results",
 *   author: "Optimax Team",
 *   authorRole: "Web Development",
 *   seo: { title: "…", description: "…" },
 * }
 */

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  bodyHtml: string;
  category?: string;
  publishedAt: string;
  modifiedAt?: string;
  estimatedReadTime?: number;
  image?: string;
  imageAlt?: string;
  author?: string;
  authorRole?: string;
  authorBio?: string;
  draft?: boolean;
  seo?: Seo;
}

/* Manually-authored posts live here; the SEO batch is merged from seo-posts.ts.
 * Incoming records whose slug collides with a manual post are rejected —
 * manually-authored entries always win. */
const manualPosts: Post[] = [];

const manualSlugs = new Set(manualPosts.map((p) => p.slug));

export const posts: Post[] = [
  ...manualPosts,
  ...optimaxSeoPosts.filter((p) => !manualSlugs.has(p.slug)),
];

const hydrate = (p: Post): Post => ({
  ...p,
  estimatedReadTime: p.estimatedReadTime ?? readingTimeMinutes(p.bodyHtml),
});

export const publishedPosts: Post[] = posts
  .filter((p) => !p.draft)
  .map(hydrate)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getPostBySlug(slug: string): Post | undefined {
  return publishedPosts.find((p) => p.slug === slug);
}
