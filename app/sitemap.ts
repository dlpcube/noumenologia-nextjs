import type { MetadataRoute } from "next";
import { getAllPosts, SECTIONS } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((p) => ({
    url: SITE_URL + p.url,
    lastModified: p.date,
  }));
  const sections = SECTIONS.map((s) => ({ url: `${SITE_URL}/${s}` }));

  return [{ url: SITE_URL }, ...sections, ...posts];
}
