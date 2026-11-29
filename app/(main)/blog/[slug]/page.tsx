import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { PageShell } from "@/components/landing/PageShell";
import { loadPost, postDate } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await loadPost((await params).slug).catch(() => null);
  if (!result || !("post" in result)) return { title: "Blog" };
  const { post } = result;
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title, description, publishedTime: post.publishedAt, modifiedTime: post.updatedAt, ...(post.coverImage && { images: [post.coverImage] }) },
    twitter: { card: post.coverImage ? "summary_large_image" : "summary", title, description },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const result = await loadPost((await params).slug);
  if (!result) notFound();
  if ("redirect" in result) permanentRedirect(`/blog/${result.redirect}`);
  const { post } = result;

  return (
    <PageShell>
      <article className="rise mx-auto max-w-[760px] px-4 pt-[168px] pb-28 font-geist max-sm:pt-32">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-stone transition-colors hover:text-ink">
          <ArrowLeft className="size-4" /> All posts
        </Link>
        <p className="mt-10 font-mono text-xs font-medium uppercase tracking-[0.14em] text-stone">
          {[post.tag, postDate(post.publishedAt), `${post.readMinutes} min read`].filter(Boolean).join("  ·  ")}
        </p>
        <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">{post.title}</h1>
        {post.excerpt && <p className="mt-6 text-xl leading-[1.45] text-stone">{post.excerpt}</p>}
        {post.authorName && <p className="mt-6 text-sm font-medium text-ink">By {post.authorName}</p>}
        {post.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element -- remote cover from lyrix-cloud
          <img src={post.coverImage} alt="" className="mt-10 aspect-[2/1] w-full rounded-[22px] border border-line object-cover" />
        )}
        {/* Cleaned by lyrix-cloud when the post was saved. */}
        <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </PageShell>
  );
}
