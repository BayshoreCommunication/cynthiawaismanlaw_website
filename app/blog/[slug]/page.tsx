import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import Breadcrumb from "@/components/shared/Breadcrumb";
import BlogSidebar, {
  SidebarCategoryItem,
  SidebarRecentPost,
} from "@/components/blog/BlogSidebar";
import {
  getPostBySlug,
  getPostImage,
  getAllPostSlugs,
  getAllPostSummaries,
  computeCategoryCounts,
} from "@/lib/blog";
import { hasStaticBlog, StaticBlogRenderer } from "@/components/static-blogs";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  const imageMeta = post.featuredImageMeta;
  const canonicalUrl = post.canonicalUrl ?? `${SITE_URL}/blog/${slug}`;

  return pageMetadata({
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    path: `/blog/${slug}`,
    canonical: canonicalUrl,
    image: getPostImage(post),
    imageAlt: imageMeta?.alt ?? post.title,
    imageWidth: imageMeta?.width,
    imageHeight: imageMeta?.height,
    absoluteTitle: Boolean(post.metaTitle),
    article: {
      publishedTime: `${post.isoDate}Z`,
      modifiedTime: post.modified ? `${post.modified}Z` : undefined,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
    },
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  const post = getPostBySlug(slug);
  const allPosts = getAllPostSummaries();

  if (!post) {
    notFound();
  }

  const isStaticBlog = hasStaticBlog(slug);
  const imageMeta = post.featuredImageMeta;
  const canonicalUrl = post.canonicalUrl ?? `${SITE_URL}/blog/${slug}`;
  const fullImageUrl = `${SITE_URL}${getPostImage(post)}`;

  // Categories formatted for sidebar with real counts matching the blog listing
  const sidebarCats: SidebarCategoryItem[] = computeCategoryCounts(allPosts);

  // Recent posts formatted for sidebar (exclude current post)
  const sidebarRecent: SidebarRecentPost[] = allPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 5)
    .map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      date: p.date,
      category: p.category,
    }));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    datePublished: `${post.isoDate}Z`,
    dateModified: `${post.modified || post.isoDate}Z`,
    author: {
      "@type": "Person",
      name: post.author,
      url: `${SITE_URL}/attorney/waisman-cynthia-i`,
    },
    publisher: {
      "@type": "LegalService",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
    },
    image: imageMeta
      ? {
          "@type": "ImageObject",
          url: fullImageUrl,
          contentUrl: fullImageUrl,
          width: imageMeta.width,
          height: imageMeta.height,
          name: imageMeta.title,
          caption: imageMeta.caption,
          description: imageMeta.description,
        }
      : fullImageUrl,
    articleSection: post.category,
    ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
  };

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="w-full max-w-full overflow-x-clip bg-[#fbfcfd] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* 1. Hero Breadcrumb Banner */}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
        badge={post.category.toUpperCase()}
        title="Building Your Brighter Tomorrow With Proven Immigration And Estate Planning Strategies"
        bgImage="/images/breadcrumb-bg-image.png"
      />

      {/* 2. Article Body & Sidebar */}
      <section className="relative w-full py-10 sm:py-16 lg:py-20 bg-white">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Full Article Content */}
            <article className="lg:col-span-8 text-[#2b2b2b] min-w-0">
              {/* Category, Author & American Format Publish / Updated Dates */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-gray-500 font-sans mb-3.5">
                <span className="inline-block bg-[#FAF7F2] text-[#091D46] border border-amber-200/70 font-semibold px-2.5 py-0.5 rounded-sm uppercase tracking-wider text-[11px]">
                  {post.category}
                </span>
                <span aria-hidden="true">•</span>
                <span>
                  Published:{" "}
                  <time
                    dateTime={post.isoDate.slice(0, 10)}
                    className="font-medium text-[#374151]"
                  >
                    {post.publishedDateLong}
                  </time>
                </span>
                {post.updatedDateLong && (
                  <>
                    <span aria-hidden="true">•</span>
                    <span>
                      Updated:{" "}
                      <time
                        dateTime={(post.modified || post.isoDate).slice(0, 10)}
                        className="font-medium text-[#374151]"
                      >
                        {post.updatedDateLong}
                      </time>
                    </span>
                  </>
                )}
                <span aria-hidden="true">•</span>
                <span>By {post.author}</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] font-normal text-[#091D46] leading-[1.2] mb-6 tracking-tight">
                {post.title}
              </h1>

              {/* Feature Image at the Start of Blog Details */}
              {post.featuredImage && (
                <figure
                  itemScope
                  itemType="https://schema.org/ImageObject"
                  className="mb-8 rounded-xl overflow-hidden border border-gray-200/90 bg-[#fbfcfd] shadow-xs"
                >
                  <meta itemProp="contentUrl" content={fullImageUrl} />
                  <meta
                    itemProp="name"
                    content={imageMeta?.title ?? post.title}
                  />
                  {imageMeta?.description && (
                    <meta
                      itemProp="description"
                      content={imageMeta.description}
                    />
                  )}
                  <Image
                    src={post.featuredImage}
                    alt={imageMeta?.alt ?? post.title}
                    title={imageMeta?.title ?? post.title}
                    width={imageMeta?.width ?? 1000}
                    height={imageMeta?.height ?? 510}
                    preload
                    sizes="(max-width: 1024px) 100vw, 840px"
                    className="w-full h-auto object-cover block"
                  />
                  {imageMeta?.caption && (
                    <figcaption
                      itemProp="caption"
                      className="px-4 py-3 text-xs sm:text-[13.5px] text-[#5b6776] italic bg-[#FAF7F2] border-t border-gray-200/80 leading-relaxed"
                    >
                      {imageMeta.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Article Content: Static React Component or Stored WordPress HTML */}
              {isStaticBlog ? (
                <>
                  <StaticBlogRenderer slug={slug} />
                  <div className="mt-10 pt-6 border-t border-gray-200">
                    <Link
                      href="/blog"
                      className="text-xs font-bold text-[#091D46] hover:text-[#ECAB3C] uppercase tracking-wider transition-colors font-sans"
                    >
                      ← Back to All Articles
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="font-sans text-[15px] sm:text-[16px] text-[#374151] leading-[1.8] space-y-5
                      [&_p]:mb-5 [&_p]:leading-relaxed
                      [&_h2]:font-serif [&_h2]:text-[24px] sm:[&_h2]:text-[28px] [&_h2]:font-normal [&_h2]:text-[#091D46] [&_h2]:mt-8 [&_h2]:mb-4
                      [&_h3]:font-serif [&_h3]:text-[20px] sm:[&_h3]:text-[22px] [&_h3]:font-normal [&_h3]:text-[#091D46] [&_h3]:mt-6 [&_h3]:mb-3
                      [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ul]:space-y-2
                      [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_ol]:space-y-2
                      [&_li]:text-[#374151]
                      [&_a]:text-[#0056b3] [&_a]:underline hover:[&_a]:text-[#091D46]
                      [&_blockquote]:border-l-4 [&_blockquote]:border-[#ECAB3C] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-6 [&_blockquote]:text-gray-700
                      [&_strong]:font-semibold [&_strong]:text-[#091D46]
                      [&_img]:rounded-lg [&_img]:my-6 [&_img]:max-w-full [&_img]:h-auto
                      [&_table]:w-full [&_table]:my-6 [&_table]:border-collapse [&_table]:text-[14px] sm:[&_table]:text-[15px]
                      [&_td]:border [&_td]:border-gray-200 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />

                  {/* Consultation Callout */}
                  <div className="mt-12 p-6 sm:p-7 bg-[#FAF7F2] rounded-lg border border-amber-200/60 shadow-2xs">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#091D46] mb-2.5">
                      Have Questions Regarding This Legal Topic?
                    </h3>
                    <p className="text-sm text-[#4a5568] leading-relaxed mb-4">
                      Attorney Cynthia I. Waisman is ready to assist you. Call
                      our office at{" "}
                      <a
                        href="tel:+18132796180"
                        className="text-[#0056b3] hover:text-[#003d80] underline font-medium"
                      >
                        +1 (813) 279-6180
                      </a>{" "}
                      or request a consultation online.
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href="/contact"
                        className="bg-[#ECAB3C] hover:bg-[#dca034] text-[#091D46] font-bold text-xs tracking-wider uppercase py-3 px-5 rounded-md inline-flex items-center gap-2 transition-all shadow-sm font-sans"
                      >
                        <span>Request Consultation</span>
                        <span>→</span>
                      </Link>
                      <Link
                        href="/blog"
                        className="text-xs font-bold text-[#091D46] hover:text-[#ECAB3C] uppercase tracking-wider transition-colors font-sans"
                      >
                        ← Back to All Articles
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </article>

            {/* Right Column: Sticky Sidebar */}
            <div className="lg:col-span-4 lg:sticky lg:top-[164px] self-start">
              <BlogSidebar
                activeCategory={post.category}
                categories={sidebarCats}
                recentPosts={sidebarRecent}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
