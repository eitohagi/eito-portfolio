import type { MetadataRoute } from "next";
import { site } from "./site";
import { works } from "./works-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/projects", priority: 0.7 },
    ...works.map((w) => ({ path: `/works/${w.slug}`, priority: 0.8 })),
  ];

  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
