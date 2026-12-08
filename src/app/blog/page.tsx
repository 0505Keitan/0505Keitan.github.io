import { getAllPosts } from "@/lib/blog";
import BlogList from "@/components/blog-list";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — 0505Keitan",
  description: "リバースエンジニアリングの技術記事と学習ログ",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Blog</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Reverse Engineering / Binary Analysis / CTF
      </p>
      <div className="mt-10">
        <BlogList posts={posts} />
      </div>
    </div>
  );
}
