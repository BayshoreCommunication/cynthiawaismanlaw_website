import React from "react";
import HowToChooseAnEstatePlanningAttorneyInTampaBlog from "./blogs/how-to-choose-an-estate-planning-attorney-in-tampa";

const STATIC_BLOG_SLUGS = new Set<string>([
  "how-to-choose-an-estate-planning-attorney-in-tampa",
]);

export function hasStaticBlog(slug: string): boolean {
  return STATIC_BLOG_SLUGS.has(slug);
}

export function StaticBlogRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case "how-to-choose-an-estate-planning-attorney-in-tampa":
      return <HowToChooseAnEstatePlanningAttorneyInTampaBlog />;
    default:
      return null;
  }
}
