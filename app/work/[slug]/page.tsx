import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/markdown";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// Build one static HTML page per Markdown file at build time
export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

// Page <title> and description for Google and LinkedIn previews
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} | Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to home
      </Link>

      <header className="mt-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="text-4xl font-bold tracking-tight">{study.title}</h1>
        <p className="text-xl text-muted-foreground">{study.subtitle}</p>

        <dl className="grid grid-cols-1 gap-4 border-y py-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-muted-foreground">Role</dt>
            <dd className="font-medium">{study.role}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Status</dt>
            <dd className="font-medium">{study.status}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Client</dt>
            <dd className="font-medium">{study.client}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-2">
          {study.stack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>

        {study.website && (
          <a
            href={study.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium underline underline-offset-4"
          >
            Visit live website ↗
          </a>
        )}
      </header>

      <article className="mt-12">
        <Markdown content={study.content} />
      </article>
    </main>
  );
}