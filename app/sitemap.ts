import type { MetadataRoute } from "next";

import { localePaths } from "@/content/locales";
import { getBlogPosts } from "@/lib/blog-posts";
import { BASE_URL, SITE_LAST_UPDATED } from "@/lib/seo";

// The image is built without database settings, so posts are only known at run time.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items: posts } = await getBlogPosts();
  const pages = ["", localePaths.tr, "/faq", "/privacy", ...(posts.length > 0 ? ["/blog"] : [])];

  return [
    ...pages.map((path) => ({ url: `${BASE_URL}${path}`, lastModified: SITE_LAST_UPDATED })),
    ...posts.map((post) => ({ url: `${BASE_URL}/blog/${post.slug}`, lastModified: new Date(post.updatedAt) }))
  ];
}
