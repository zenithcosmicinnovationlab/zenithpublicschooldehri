import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const baseUrl = SITE.url;

const routes = [
  "",
  "/about",
  "/admissions",
  "/academics",
  "/facilities",
  "/teachers",
  "/achievements",
  "/gallery",
  "/mandatory-disclosure",
  "/information-hub",
  "/contact",
  "/sitemap-page",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${baseUrl}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
