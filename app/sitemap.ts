import type { MetadataRoute } from "next";
import { projectRoutes } from "./components/curated-projects-data";
import { siteUrl } from "./seo";

const staticRoutes = ["/", "/about", "/projects"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticRoutes,
    ...projectRoutes,
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path === "/about" ? 0.7 : 0.8,
  }));
}
