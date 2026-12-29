import type { MetadataRoute } from "next";
import { getPublicProjects } from "@/lib/public-data";

const STATIC_ROUTES = [
  "",
  "/about",
  "/about/our-story",
  "/about/leadership",
  "/about/vision-and-mission",
  "/about/core-values",
  "/businesses",
  "/businesses/rds-building-constructors",
  "/businesses/rds-roofing",
  "/businesses/rds-heavy-solutions",
  "/businesses/avelora",
  "/core-pillars",
  "/core-pillars/pre-engineered-steel-buildings",
  "/core-pillars/structural-steel-fabrication",
  "/core-pillars/roofing-and-wall-cladding",
  "/core-pillars/mezzanine-floors-and-staircases",
  "/core-pillars/civil-and-turnkey-construction",
  "/core-pillars/crane-erection-and-logistics",
  "/core-pillars/interior-design",
  "/projects",
  "/projects/completed",
  "/projects/ongoing",
  "/experience",
  "/industries",
  "/facilities",
  "/quality-and-safety",
  "/insights",
  "/downloads",
  "/careers",
  "/contact",
  "/request-a-proposal",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const now = new Date();
  const projects = await getPublicProjects("?limit=100");

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route.startsWith("/projects") ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/core-pillars") ? 0.9 : 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...projectEntries];
}
