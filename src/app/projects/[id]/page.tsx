import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllProjects, getProject } from "@/lib/projects";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) return {};
  return {
    title: `${project.title} — 0505Keitan`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <Link
        href="/"
        className="text-sm text-neutral-400 hover:text-neutral-900 transition-colors"
      >
        ← Back
      </Link>

      <h1 className="mt-8 text-3xl font-bold tracking-tight md:text-4xl">
        {project.title}
      </h1>

      <div className="mt-2 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-neutral-200 px-2 py-0.5 text-xs text-neutral-500"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.image && (
        <div className="mt-8 overflow-hidden rounded-lg bg-neutral-100">
          <img
            src={project.image}
            alt={project.title}
            className="aspect-video w-full object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-neutral mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: project.contentHtml }}
      />

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block text-sm"
        >
          View project →
        </a>
      )}
    </div>
  );
}
