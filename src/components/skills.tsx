import { skills, categoryLabels, type Skill } from "@/data/skills";

const categories: Skill["category"][] = [
  "language",
  "framework",
  "infrastructure",
  "tool",
  "ai",
];

export default function Skills() {
  return (
    <section className="px-4 py-12">
      <h2 className="mb-8 text-xs font-medium uppercase tracking-widest text-neutral-400">
        Skills
      </h2>
      <div className="space-y-6">
        {categories.map((cat) => {
          const items = skills.filter((s) => s.category === cat);
          return (
            <div key={cat}>
              <p className="mb-2 text-xs text-neutral-400">
                {categoryLabels[cat]}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded border border-neutral-200 px-2.5 py-1 text-sm text-neutral-700"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
