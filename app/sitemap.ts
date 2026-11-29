import type { MetadataRoute } from "next";
import { loadPosts } from "@/lib/blog";

const base = "https://lyrix-seven.vercel.app"; // keep in sync with metadataBase in app/layout.tsx

const pages = ["", "/pricing", "/plugins", "/blog", "/changelog", "/roadmap", "/docs", "/contributing", "/privacy-policy", "/terms-and-services", "/mit-license"];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await loadPosts(100);
  return [
    ...pages.map((path) => ({ url: `${base}${path}` })),
    ...posts.map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: post.updatedAt })),
  ];
}
