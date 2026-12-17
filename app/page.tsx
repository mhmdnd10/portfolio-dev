import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { getAllCaseStudies } from "@/lib/content";

// ✏️ Your details: edit text here, not in the layout below
const profile = {
  name: "Mohammad Naserldeen",
  role: "Full Stack Software Engineer · Beirut, Lebanon",
  headline: "I build web, mobile and AI-powered systems that real businesses run on.",
  intro:
    "Full stack engineer working with Laravel, Node.js, TypeScript, Next.js and Flutter. I take projects from business requirements to production, and my work is live with clients in Lebanon and Germany.",
  email: "hamoudind227@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammadnaserldeen",
  github: "https://github.com/mhmdnd10",
  cv: "/cv.pdf", // put your CV in the public/ folder as cv.pdf
};

const skills = [
  { group: "Languages", items: ["PHP", "JavaScript", "TypeScript", "Dart", "Python", "SQL"] },
  { group: "Backend", items: ["Laravel", "Node.js", "REST APIs", "Prisma", "Laravel Sanctum", "RBAC", "Queues & Jobs"] },
  { group: "Frontend & Mobile", items: ["Next.js", "React", "Tailwind CSS", "Zod", "Flutter", "GetX"] },
  { group: "AI", items: ["LLM Integration", "Claude API", "Gemini API"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "Database Design", "Indexing", "Transactions"] },
  { group: "Architecture & Tools", items: ["System Design", "Clean Architecture", "SOLID", "Design Patterns", "Docker", "Linux", "Nginx", "Git"] },
];

const experience = [
  {
    role: "Software Engineering Trainee",
    company: "SE2 Academy, Engineering Accelerator (1:1 mentorship)",
    period: "Aug 2026 – Present",
    description: "Building the backend of a full-stack Next.js application and practicing end-to-end system design, reviewed by senior engineers.",
  },
  {
    role: "Flutter Developer Intern",
    company: "BrainKets",
    period: "May 2025 – Jul 2025",
    description: "Built project and task management modules with dashboards and role-based access, from Figma to web, Android and iOS.",
  },
  {
    role: "Full Stack Developer Intern",
    company: "XpertBot Academy",
    period: "Oct 2024 – Apr 2025",
    description: "Developed Flutter apps backed by Laravel REST APIs with secure authentication, real-time notifications and MySQL.",
  },
];

export default function HomePage() {
  const studies = getAllCaseStudies();
  const testimonials = studies.filter((s) => s.testimonial).map((s) => s.testimonial!);

  return (
    <main className="mx-auto max-w-4xl px-6 py-20 space-y-24">
      {/* 1. Hero */}
      <section className="space-y-6">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-sm text-muted-foreground">{profile.role}</p>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.headline}</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{profile.intro}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background">
            See my work
          </a>
          <a href={profile.cv} className="rounded-md border px-5 py-2.5 text-sm font-medium">
            Download CV
          </a>
        </div>
      </section>

      {/* 2. Projects */}
      <section id="work" className="space-y-8">
        <h2 className="text-2xl font-semibold">Selected work</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {studies.map((study) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className="group flex flex-col gap-4 rounded-xl border p-6 transition hover:shadow-md"
            >
              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              <h3 className="text-xl font-semibold">{study.title}</h3>
              <p className="text-sm text-muted-foreground">{study.summary}</p>
              <p className="mt-auto text-sm font-medium group-hover:underline">Read case study →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Testimonials */}
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">What clients say</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <blockquote key={t.author} className="flex flex-col gap-4 rounded-xl border p-6">
              <p className="italic">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-auto text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{t.author}</span>
                <br />
                {t.title}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 4. Skills */}
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Skills</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.group} className="space-y-3">
              <h3 className="font-medium">{skill.group}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <Badge key={item} variant="outline">{item}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Experience */}
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Experience</h2>
        <div className="space-y-6">
          {experience.map((job) => (
            <div key={job.role} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
              <p className="text-sm text-muted-foreground">{job.period}</p>
              <div className="space-y-1">
                <h3 className="font-medium">{job.role}</h3>
                <p className="text-sm text-muted-foreground">{job.company}</p>
                <p className="text-sm">{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Contact */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Let&apos;s work together</h2>
        <p className="text-muted-foreground">
          Open to full-time roles and freelance projects.
        </p>
        <div className="flex flex-wrap gap-6 text-sm font-medium">
          <a href={`mailto:${profile.email}`} className="underline underline-offset-4">Email</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">GitHub</a>
        </div>
      </section>
    </main>
  );
}