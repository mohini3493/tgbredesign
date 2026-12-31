import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { routesService } from "@/features/routes/services";
import { citiesService } from "@/features/cities/services";
import { eventsService } from "@/features/events/services";

/** Top-level sections listed in the sitemap (independent of the header nav, which also links noindex demo pages). */
const sitemapSections = [
  "/routes",
  "/rides",
  "/clubs",
  "/events",
  "/garage",
  "/app",
  "/digital-garage",
  "/expense-manager",
  "/group-ride-tracking",
  "/ride-tracker",
  "/ride-analytics",
  "/mileage-calculator",
  "/motorcycle-clubs",
  "/about-us",
  "/careers",
  "/contributors",
  "/marketplace",
  "/cities",
  "/cities/bengaluru",
  "/blog",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [routes, cities, events] = await Promise.all([
    routesService.getPopular(50),
    citiesService.getAll(),
    eventsService.getUpcoming(50),
  ]);
  const u = (p: string) => `${siteConfig.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "daily", priority: 1 },
    ...sitemapSections.map((href) => ({
      url: u(href),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...routes.map((r) => ({
      url: u(`/routes/${r.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...cities.map((c) => ({
      url: u(`/cities/${c.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...events.map((e) => ({
      url: u(`/events/${e.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
