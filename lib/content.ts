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
  testimonial?: Testimonial | null;
  content: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  title: string;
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

// All case studies, sorted by the "order" field at the top of each file
export function getAllCaseStudies() {
  return getCaseStudySlugs()
    .map((slug) => getCaseStudy(slug))
    .filter((study): study is CaseStudy => study !== null)
    .sort((a, b) => a.order - b.order);
}