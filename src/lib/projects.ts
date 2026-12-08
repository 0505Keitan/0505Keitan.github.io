import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";

const contentDir = path.join(process.cwd(), "content/projects");

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
};

export type ProjectDetail = Project & {
  contentHtml: string;
};

export function getAllProjects(): Project[] {
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const id = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(contentDir, file), "utf-8");
    const { data } = matter(raw);
    return {
      id,
      title: data.title ?? id,
      description: data.description ?? "",
      tags: data.tags ?? [],
      image: data.image,
      link: data.link,
    };
  });
}

export async function getProject(id: string): Promise<ProjectDetail | null> {
  const filePath = path.join(contentDir, `${id}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const result = await remark().use(gfm).use(html, { sanitize: false }).process(content);

  return {
    id,
    title: data.title ?? id,
    description: data.description ?? "",
    tags: data.tags ?? [],
    image: data.image,
    link: data.link,
    contentHtml: result.toString(),
  };
}
