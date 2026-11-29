import type { Metadata } from "next";
import { BlogCards } from "@/components/landing/BlogCards";
import { PageHero, PageShell } from "@/components/landing/PageShell";
import { loadPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Product news, guides and engineering notes from the Lyrix team.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Lyrix blog", description: "Product news, guides and engineering notes from the Lyrix team." },
};

export default async function BlogPage() {
  const posts = await loadPosts();
  return (
    <PageShell>
      <PageHero eyebrow="Lyrix blog" title="Notes from" accent="the team." text="Product news, guides and engineering notes on building sites visually and rendering them natively." />
      <section className="px-4 pb-24 font-geist">
        <div className="mx-auto max-w-[1160px]">
          {posts.length ? <BlogCards posts={posts} /> : <p className="py-16 text-center font-mono text-sm text-stone">No posts yet. Check back soon.</p>}
        </div>
      </section>
    </PageShell>
  );
}
