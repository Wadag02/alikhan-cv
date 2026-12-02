import type { MetadataRoute } from "next";
import { getProjects } from "@/content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  return [
    "",
    "/projects",
    ...getProjects().map((p) => `/projects/${p.slug}`),
  ].map((path) => ({ url: base + path }));
}
