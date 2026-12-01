import type { MetadataRoute } from "next";
import { SITE_HOME_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const date = new Date().toISOString();

  const routes = ["", "/facts"].map((path) => ({
    url: `${SITE_HOME_URL}${path}`,
    lastModified: date,
  }));

  return routes;
}
