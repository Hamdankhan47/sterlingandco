import type { MetadataRoute } from "next";
import { industries, serviceCategories } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const publicRoutes = ["", "/about", "/services", "/industries", "/resources", "/contact", "/privacy", "/cookies"];

  return [
    ...publicRoutes.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...serviceCategories.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...industries.map((industry) => ({
      url: `${baseUrl}/industries/${industry.slug}`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
