import Link from "next/link";
import { type Post } from "@/lib/blog";

export default function BlogList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <p className="text-sm text-neutral-400">まだ記事がありません。</p>;
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="group block no-underline"
        >
          <time className="text-xs text-neutral-400">{post.date}</time>
          <h3 className="mt-0.5 text-base font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors">
            {post.title}
          </h3>
          <p className="mt-1 text-sm text-neutral-500 line-clamp-2">
            {post.description}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-neutral-200 px-1.5 py-0.5 text-xs text-neutral-500"
              >
                {tag}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}
