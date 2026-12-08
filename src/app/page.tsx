import Link from "next/link";
import Hero from "@/components/hero";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Footer from "@/components/footer";
import BlogList from "@/components/blog-list";
import { getAllPosts } from "@/lib/blog";

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl">
      <main>
        <Hero />
        <Projects />
        {recentPosts.length > 0 && (
          <section className="px-4 py-12">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                Blog
              </h2>
              <Link
                href="/blog"
                className="text-xs text-neutral-400 hover:text-neutral-900 transition-colors"
              >
                View all →
              </Link>
            </div>
            <BlogList posts={recentPosts} />
          </section>
        )}
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
