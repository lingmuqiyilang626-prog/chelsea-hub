import type { MetadataRoute } from "next";
import { sections } from "@/data/navigation";
import { getPlayerSlugs } from "@/data/players";
import { origin } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = new Set(["/", ...sections.flatMap(s => s.items.map(([, href]) => href.split(/[?#]/)[0]))]);
  routes.delete("/search");
  for (const slug of await getPlayerSlugs()) routes.add("/players/" + slug);
  return [...routes].map(path => ({ url: origin + path }));
}
