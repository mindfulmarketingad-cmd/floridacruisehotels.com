import type { MetadataRoute } from "next";
import { routes } from "@/content";
import { SITE_LASTMOD, SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  // The home page links to every guide and port, so it changes whenever any page does.
  const newest = routes.reduce(
    (latest, route) => (route.updated && route.updated > latest ? route.updated : latest),
    SITE_LASTMOD,
  );
  return routes.map((route) => ({
    url: route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    lastModified: route.path === "/" ? newest : (route.updated ?? SITE_LASTMOD),
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.path === "/" ? 1 : route.path.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
