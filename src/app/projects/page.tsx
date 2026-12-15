import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ProjectRow } from "@/components/project-row";
import { getProjects } from "@/db/queries";
import { pageMetadata } from "@/lib/seo";
import { projectsSchema } from "@/lib/schema";
import { socials } from "@/data/profile";
import { eyebrow } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Side projects",
  description: "Web apps, native Linux apps and Rust tools built by Shahriar Ridom.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <section aria-labelledby="projects-page-heading" className="pt-8 md:pt-20">
      <JsonLd data={projectsSchema(projects)} />
      <div className="max-w-xl">
        <p className={eyebrow}>Side projects</p>
        <h1 id="projects-page-heading" className="mt-3 text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display">
          Things I build for myself.
        </h1>
        <p className="mt-5 text-lead leading-relaxed text-ink-soft">
          Software I build outside client work: native Linux tools, experiments and web apps. They show how I write
          and structure code.
        </p>
      </div>
      <div className="mt-10">
        {projects.length === 0 ? (
          <p className="border-t border-line py-10 text-ink-soft">Nothing here yet. Check back soon.</p>
        ) : (
          projects.map((p, i) => <ProjectRow key={p.slug} project={p} index={i} headingLevel={2} />)
        )}
      </div>
      <p className="mt-4 text-center text-body text-ink-soft">
        More code lives on{" "}
        <a href={socials.github.href} target="_blank" rel="noreferrer" className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
          GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    </section>
  );
}
