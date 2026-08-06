import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "monthly" as const, priority: 1, lastModified: now },
    { url: `${site.url}/projetos`, changeFrequency: "weekly" as const, priority: 0.9, lastModified: now },
    { url: `${site.url}/produtos`, changeFrequency: "monthly" as const, priority: 0.9, lastModified: now },
    { url: `${site.url}/sobre`, changeFrequency: "yearly" as const, priority: 0.7, lastModified: now },
    { url: `${site.url}/contato`, changeFrequency: "yearly" as const, priority: 0.8, lastModified: now },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${site.url}/projetos/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
