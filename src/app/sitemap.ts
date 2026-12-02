import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { posts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/book", "/contact", "/blog", "/privacy"].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date(),
    priority: p === "" ? 1 : 0.8,
  }));
  return [...pages, ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 }))];
}
