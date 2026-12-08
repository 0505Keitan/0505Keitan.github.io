export type Skill = {
  name: string;
  category: "language" | "framework" | "infrastructure" | "tool" | "ai";
};

export const skills: Skill[] = [
  { name: "TypeScript", category: "language" },
  { name: "Python", category: "language" },

  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "Node.js", category: "framework" },
  { name: "Express", category: "framework" },

  { name: "Docker", category: "infrastructure" },
  { name: "PostgreSQL", category: "infrastructure" },
  { name: "Redis", category: "infrastructure" },

  { name: "Git", category: "tool" },
  { name: "Figma", category: "tool" },
  { name: "Linux", category: "tool" },

  { name: "Claude", category: "ai" },
  { name: "Muse", category: "ai" },
  { name: "ChatGPT", category: "ai" },
  { name: "GLM-5.3", category: "ai" },
];

export const categoryLabels: Record<Skill["category"], string> = {
  language: "Languages",
  framework: "Frameworks",
  infrastructure: "Infrastructure",
  tool: "Tools",
  ai: "AI",
};
