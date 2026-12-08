import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";
import { getAllPosts } from "@/lib/blog";
import { getAllImmigrationSlugs } from "@/lib/immigration";
import { getAllProbateSlugs } from "@/lib/probateData";
import { getAllGuardianshipSlugs } from "@/lib/guardianshipData";
import { SITE_URL } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

const page = (
  route: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"] = "monthly",
  lastModified?: string
): Entry => ({
  url: `${SITE_URL}${route}`,
  ...(lastModified && { lastModified }),
  changeFrequency,
  priority,
});

/**
 * Pages that exist in the app tree but are left out of the sitemap on
 * purpose (redirects, duplicates of other pages, hidden utility pages).
 */
const EXCLUDED_PATHS = new Set([
  "/attorney", // redirect to /attorney/waisman-cynthia-i
  "/about/our-attorney", // redirect copy
  "/privacy-policy", // copy of /privacy
  "/sitemap", // redirect to /site-map
  "/review", // hidden review page
  "/review-us", // hidden review page
  "/terms-of-use", // copy of other pages
  "/estate-planning-services/funding-revocable-trust", // copy of funding-administration page
]);

/** Section hub pages — slightly higher priority than child pages. */
const HUB_PATHS = new Set([
  "/immigration-law-overview",
  "/estate-planning-services",
  "/probate-administration",
  "/guardianship-services",
  "/estate-planning-attorney-tampa",
  "/probate-lawyer-tampa",
  "/wills-and-trusts-lawyer-tampa",
]);

/**
 * Walks the app directory and collects a site-root-relative path for every
 * page.tsx. Route groups are stripped, so new pages — including ones inside
 * (group) folders — are picked up automatically without editing this file.
 */
function collectAppRoutes(dir: string, base = ""): string[] {
  const routes: string[] = [];

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const segments = [...(base ? [base] : []), entry.name];
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name.startsWith("(") && entry.name.endsWith(")")) {
        // Route groups don't contribute to the URL.
        routes.push(...collectAppRoutes(fullPath, base));
      } else if (!entry.name.includes("[")) {
        // Dynamic segments are handled by their data sources instead.
        routes.push(...collectAppRoutes(fullPath, segments.join("/")));
      }
    } else if (entry.isFile() && entry.name === "page.tsx") {
      routes.push(base === "" ? "" : `/${base}`);
    }
  }

  return routes;
}

/**
 * Priority / change-frequency for a statically discovered page.
 */
function staticEntry(route: string): Entry {
  if (route === "") return page("", 1.0, "weekly");
  if (route === "/blog") return page(route, 0.8, "weekly");
  if (HUB_PATHS.has(route)) return page(route, 0.9);
  if (route === "/site-map") return page(route, 0.3, "yearly");
  if (route === "/privacy" || route === "/disclaimer")
    return page(route, 0.2, "yearly");
  return page(route, 0.8);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const appDir = path.join(process.cwd(), "app");
  const staticRoutes = collectAppRoutes(appDir).filter(
    (route) => !EXCLUDED_PATHS.has(route)
  );

  const immigration = getAllImmigrationSlugs().map((slug) =>
    page(`/immigration-law-overview/${slug}`, 0.8)
  );
  const probate = getAllProbateSlugs().map((slug) =>
    page(`/probate-administration/${slug}`, 0.8)
  );
  const guardianship = getAllGuardianshipSlugs().map((slug) =>
    page(`/guardianship-services/${slug}`, 0.8)
  );
  const blog = getAllPosts().map((post) =>
    // lastModified = last edit; falls back to the original publish date.
    page(
      `/blog/${post.slug}`,
      post.isStatic ? 0.8 : 0.6,
      post.isStatic ? "monthly" : "yearly",
      (post.modified || post.isoDate).slice(0, 10)
    )
  );

  return [
    ...staticRoutes.map(staticEntry),
    ...immigration,
    ...probate,
    ...guardianship,
    ...blog,
  ];
}
