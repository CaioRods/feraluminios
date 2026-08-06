import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projetos`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/produtos`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/sobre`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/contato`, changeFrequency: "yearly", priority: 0.8 },
  ].map((r) => ({ ...r, lastModified: now }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${site.url}/projetos/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
