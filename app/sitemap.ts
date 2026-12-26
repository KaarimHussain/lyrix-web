import { siteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";
import { loadPosts } from "@/lib/blog";
import { docs } from "@/lib/docs";

const base = siteUrl;

const pages = ["", "/pricing", "/plugins", "/blog", "/changelog", "/roadmap", "/docs", "/contributing", "/privacy-policy", "/terms-and-services", "/refund-policy", "/contact", "/mit-license"];
const features = ["visual-editor", "renderer", "lyrix-ai", "plugin-engine", "team-sync", "studio"];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await loadPosts(100);
  return [
    ...pages.map((path) => ({ url: `${base}${path}` })),
    ...features.map((slug) => ({ url: `${base}/features/${slug}` })),
    ...Object.keys(docs).map((slug) => ({ url: `${base}/docs/${slug}` })),
    ...posts.map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: post.updatedAt })),
  ];
}
