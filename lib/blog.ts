// Blog posts come from lyrix-cloud (written in its /admin/blog). Cached for a minute, so new posts show up quickly.

export type BlogCard = {
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  tag: string;
  authorName: string;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
};
export type BlogPost = BlogCard & { content: string; seoTitle: string; seoDescription: string };

export const appUrl = process.env.LYRIX_APP_URL ?? "http://localhost:3001";
const options = () => ({ next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });

/** Published posts, newest first. Empty when lyrix-cloud can't be reached. */
export async function loadPosts(limit = 50): Promise<BlogCard[]> {
  try {
    const response = await fetch(`${appUrl}/api/blog?limit=${limit}`, options());
    if (!response.ok) return [];
    const payload = (await response.json()) as { posts?: BlogCard[] };
    return Array.isArray(payload.posts) ? payload.posts : [];
  } catch {
    return [];
  }
}

/** One post, `{ redirect }` for an old address, or null. Throws when lyrix-cloud can't be reached. */
export async function loadPost(slug: string): Promise<{ post: BlogPost } | { redirect: string } | null> {
  const response = await fetch(`${appUrl}/api/blog/${encodeURIComponent(slug)}`, options());
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Blog API responded with ${response.status}`);
  return response.json();
}

export const postDate = (value: string) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
