import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { publishedPosts } from "@/lib/data/posts";
import { publishedCaseStudies } from "@/lib/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
    priority,
  });

  return [
    entry("", 1),
    entry("/services", 0.9),
    entry("/contact", 0.9),
    entry("/real-estate-website-development", 0.9),
    entry("/industries", 0.8),
    entry("/about", 0.7),
    entry("/pricing", 0.6),
    entry("/portfolio", 0.7),
    ...(publishedPosts.length ? [entry("/blog", 0.7)] : []),
    ...(publishedCaseStudies.length ? [entry("/case-studies", 0.7)] : []),
    entry("/careers", 0.3),
    entry("/privacy-policy", 0.2),
    entry("/terms", 0.2),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9, s.modifiedAt)),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 0.7, i.modifiedAt)),
    ...publishedCaseStudies.map((c) => entry(`/case-studies/${c.slug}`, 0.6, c.modifiedAt)),
    ...publishedPosts.map((p) => entry(`/blog/${p.slug}`, 0.6, p.modifiedAt)),
  ];
}
