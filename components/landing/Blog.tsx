import Link from "next/link";
import { loadPosts } from "@/lib/blog";
import { BlogCards } from "./BlogCards";
import { Accent } from "./ui";

/** The latest three posts from the Lyrix blog. Hidden until there's a published post. */
export async function Blog() {
  const posts = await loadPosts(3);
  if (posts.length === 0) return null;
  return (
    <section className="px-4 py-24 font-geist max-sm:py-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="reveal flex items-end justify-between gap-4">
          <h2 className="text-[clamp(2.25rem,3.8vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
            Latest <Accent><span className="text-[1.13em]">articles.</span></Accent>
          </h2>
          <Link href="/blog" className="text-[15px] font-medium text-stone hover:text-ink">See all <span className="ml-1.5">→</span></Link>
        </div>
        <div className="mt-9">
          <BlogCards posts={posts} />
        </div>
      </div>
    </section>
  );
}
