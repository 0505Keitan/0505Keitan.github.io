import Link from "next/link";
import { getAllProjects } from "@/lib/projects";

export default function Projects() {
  const projects = getAllProjects();

  return (
    <section className="px-4 py-12">
      <h2 className="mb-8 text-xs font-medium uppercase tracking-widest text-neutral-400">
        Projects
      </h2>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.id}
            href={`/projects/${p.id}`}
            className="group block no-underline"
          >
            {p.image && (
              <div className="mb-3 overflow-hidden rounded-lg bg-neutral-100">
                <img
                  src={p.image}
                  alt={p.title}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            )}
            <h3 className="text-base font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors">
              {p.title}
            </h3>
            <p className="mt-1 text-sm text-neutral-500 line-clamp-2">
              {p.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
