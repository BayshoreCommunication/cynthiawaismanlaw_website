import { SITE_URL } from "@/lib/seo";

export interface StaticBlogImageMeta {
  src: string;
  fileName: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  description: string;
  caption: string;
}

export interface StaticBlogFaq {
  question: string;
  answer: string;
}

export interface StaticBlogMeta {
  id: number;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  /** ISO local-time string, e.g. "2026-12-08T09:00:00" */
  date: string;
  /** ISO local-time string for last update */
  modified: string;
  author: string;
  category: string;
  categories: string[];
  tags: string[];
  excerpt: string;
  featuredImage: string;
  featuredImageMeta: StaticBlogImageMeta;
  faqs?: StaticBlogFaq[];
}

export const staticBlogPosts: StaticBlogMeta[] = [
  {
    id: 60001,
    slug: "how-to-choose-an-estate-planning-attorney-in-tampa",
    title: "How to Choose an Estate Planning Attorney in Tampa",
    metaTitle: "Choosing a Tampa Estate Planning Attorney: 6 Key Checks",
    metaDescription:
      "Pick a Tampa estate planning attorney with a clean Bar record, probate experience, and written deed-recording fees. One missed signature voids your will.",
    canonicalUrl: `${SITE_URL}/blog/how-to-choose-an-estate-planning-attorney-in-tampa`,
    date: "2026-12-08T09:00:00",
    modified: "2026-12-08T09:00:00",
    author: "Cynthia I. Waisman",
    category: "Estate Planning",
    categories: ["Estate Planning", "Wills", "Trusts", "Probate"],
    tags: [
      "Estate Planning",
      "Tampa Estate Planning Attorney",
      "Wills & Trusts",
      "Florida Homestead",
      "Florida Probate",
      "Trust Funding",
    ],
    excerpt:
      "Hire a Tampa estate planning attorney who passes six tests: a clean Florida Bar record, a plan to fund your trust after signing, a sharp answer on Florida homestead, personal drafting, a written fee scope, and a track record on the probate side.",
    featuredImage:
      "/images/static-blogs/how-to-choose-an-estate-planning-attorney-in-tampa.webp",
    featuredImageMeta: {
      src: "/images/static-blogs/how-to-choose-an-estate-planning-attorney-in-tampa.webp",
      fileName: "how-to-choose-an-estate-planning-attorney-in-tampa.webp",
      width: 1000,
      height: 510,
      alt: "Estate planning checklist showing wills, trusts, health care surrogate, and power of attorney on a clipboard with a pen overlooking the Tampa skyline.",
      title: "How to Choose an Estate Planning Attorney in Tampa",
      description:
        "Learn how to choose the right estate planning attorney in Tampa, covering key credentials, wills, trusts, powers of attorney, and Florida probate considerations.",
      caption:
        "Discover what to look for when selecting an experienced Tampa estate planning lawyer to protect your assets and family.",
    },
    faqs: [
      {
        question:
          "How long does it take to put an estate plan in place in Tampa?",
        answer:
          "A simple will often takes a few weeks. A trust with real estate funding often takes several weeks, and business interests or multiple properties can stretch it further.",
      },
      {
        question:
          "What should I bring to a first estate planning consultation?",
        answer:
          "Bring existing wills or trusts, deeds, account information, beneficiary forms, any business documents or marital agreement, and a list of the people you want as guardians, trustees and beneficiaries.",
      },
      {
        question:
          "Do I need a Florida estate plan if I moved here from another state?",
        answer:
          "You need at least a review. A will signed properly elsewhere is often recognized in Florida, but your homestead, powers of attorney and health care documents should be checked against Florida law.",
      },
      {
        question:
          "Do I still need a will if I have a revocable living trust?",
        answer:
          "Yes. A pour-over will catches assets left outside the trust, and a will is where you name a guardian for minor children.",
      },
    ],
  },
];
