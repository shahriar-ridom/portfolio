import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { aboutSchema } from "@/lib/schema";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects, getProjects } from "@/db/queries";
import { about, profile, socials } from "@/data/profile";
import { eyebrow, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "About: Next.js accessibility developer",
  description:
    "About Shahriar Ridom: a Next.js and React developer who finds and fixes accessibility problems in online stores, and builds native Linux tools in Rust on the side.",
  path: "/about",
});

export default async function AboutPage() {
  const featured = await getFeaturedProjects();
  const projects = featured.length > 0 ? featured : (await getProjects()).slice(0, 4);
  return (
    <>
      <JsonLd data={aboutSchema} />
      <div className="grid gap-12 pb-12 pt-8 md:pt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <header className="lg:sticky lg:top-10 lg:self-start">
          <p className={eyebrow}>About</p>
          <h1 className="mt-3 text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display">
            Hi, I&apos;m {profile.name}.
          </h1>
          <p className="mt-5 text-lead text-ink-soft">
            {profile.role}. Based in {profile.location}.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href={socials.github.href} target="_blank" rel="noreferrer" className={textLink}>
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={socials.linkedin.href} target="_blank" rel="noreferrer" className={textLink}>
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={socials.email.href} className={textLink}>
                Email
              </a>
            </li>
          </ul>
        </header>

        <div className="max-w-2xl space-y-16">
          <section aria-label="Introduction" className="space-y-5 text-lead leading-relaxed text-ink">
            {about.introduction.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section aria-labelledby="approach">
            <h2 id="approach" className="text-h2 font-semibold tracking-tight text-ink">
              How I work
            </h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              {about.approach.map((a) => (
                <div key={a.title} className="rounded-3xl border border-line bg-surface p-6">
                  <dt className="text-lead font-semibold text-ink">{a.title}</dt>
                  <dd className="mt-2 leading-relaxed text-ink-soft">{a.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="test-this-site" className="rounded-[24px] border border-line bg-surface p-7 sm:p-8">
            <h2 id="test-this-site" className="text-h2 font-semibold tracking-tight text-ink">
              Test this site before you trust me
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Press Tab to move through this page, zoom it to 400%, or turn on a screen reader. I built it to the same
              WCAG 2.2 AA standard I use on stores, and its code is public, so you can see how I work before we talk.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <Link href="/accessibility" className={textLink}>
                  Read the accessibility statement
                </Link>
              </li>
              <li>
                <a href={socials.source.href} target="_blank" rel="noreferrer" className={textLink}>
                  See the source code<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </section>

          <section aria-labelledby="toolbox">
            <h2 id="toolbox" className="text-h2 font-semibold tracking-tight text-ink">
              Tools I use
            </h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {about.toolbox.map((g) => (
                <div key={g.group} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-ink">{g.group}</dt>
                  <dd className="text-ink-soft">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          {projects.length > 0 && (
            <section aria-labelledby="side-projects">
              <h2 id="side-projects" className="text-h2 font-semibold tracking-tight text-ink">
                Side projects
              </h2>
              <p className="mt-2 leading-relaxed text-ink-soft">Software I build outside client work, mostly native Linux tools.</p>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/projects/${p.slug}`} className="group flex items-start justify-between gap-4 py-4">
                      <span>
                        <span className="block font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-ink">
                          {p.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-secondary text-ink-soft">{p.tech.join(" · ")}</span>
                      </span>
                      <ArrowRight size={18} strokeWidth={1.75} aria-hidden className="mt-1 shrink-0 text-ink-soft transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/projects" className={`${textLink} mt-5 inline-block`}>
                See all side projects
              </Link>
            </section>
          )}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
