import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPost } from "@/lib/blog";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — 0505Keitan Blog`,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <Link
        href="/blog"
        className="text-sm text-neutral-400 hover:text-neutral-900 transition-colors"
      >
        ← Blog
      </Link>

      <div className="mt-8">
        <time className="text-sm text-neutral-400">{post.date}</time>
        <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
          {post.title}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-neutral-200 px-2 py-0.5 text-xs text-neutral-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        className="prose prose-neutral mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </div>
  );
}
