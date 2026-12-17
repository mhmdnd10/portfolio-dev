import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const folder = path.join(process.cwd(), "content", "case-studies");

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  role: string;
  status: string;
  client: string;
  website?: string;
  stack: string[];
  tags: string[];
  order: number;
  content: string;
};

// Names of all case studies: "connectrix.md" -> "connectrix"
export function getCaseStudySlugs() {
  return fs.readdirSync(folder).map((file) => file.replace(".md", ""));
}

// Read one case study: the info at the top + the text
export function getCaseStudy(slug: string) {
  const file = path.join(folder, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { ...data, slug, content } as CaseStudy;
}