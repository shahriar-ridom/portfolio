import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CaseStudyStatus } from "@/components/case-study-status";
import { CtaBand } from "@/components/cta-band";
import { FindingCard } from "@/components/finding-card";
import { JsonLd } from "@/components/json-ld";
import {
  caseStudies,
  caseStudyFixStatus,
  caseStudyStatusLabel,
  formatCaseStudyDate,
  getCaseStudy,
} from "@/data/case-studies";
import { caseStudySchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return { title: "Case study not found", robots: { index: false } };
  return pageMetadata({ title: study.title, description: study.summary.slice(0, 160), path: `/work/${study.slug}` });
}

const h2 = "text-[1.75rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2rem]";
const body = "leading-relaxed text-ink-soft";
const list = "list-disc space-y-2 pl-6 leading-relaxed text-ink-soft marker:text-ink-soft";
const externalLink =
  "inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-line-strong decoration-2 underline-offset-4 transition-colors hover:decoration-ink";

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const statusLabel = caseStudyStatusLabel(study);
  const statusText =
    study.status === "under-review"
      ? `The pull request is open and waiting on ${study.reviewer}'s maintainers, so these fixes aren't in their code yet.`
      : study.status === "merged"
        ? `${study.reviewer} merged the pull request on ${formatCaseStudyDate(study.statusDate)}, so these fixes are now in their code.`
        : `${study.reviewer} closed the pull request without merging it on ${formatCaseStudyDate(study.statusDate)}. The fixes are still on my branch.`;

  return (
    <>
      <article className="pb-6 pt-12 md:pt-20">
        <JsonLd data={caseStudySchema(study)} />
        <nav aria-label="Breadcrumb">
          <Link href="/work" className="inline-flex items-center gap-1.5 text-[0.95rem] text-ink-soft hover:text-ink">
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden /> All case studies
          </Link>
        </nav>

        <header className="mt-8 max-w-3xl">
          <CaseStudyStatus study={study} />
          <h1 className="mt-4 text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[3.2rem]">
            {study.title}
          </h1>
          <p className="mt-5 text-[1.2rem] leading-relaxed text-ink-soft">{study.summary}</p>
        </header>

        <div className="mt-12 grid gap-8 rounded-[28px] border border-line bg-surface p-7 sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[8rem_1fr]">
            <dt className="font-semibold text-ink">Project</dt>
            <dd className={body}>
              {study.project.name}. {study.project.description}
            </dd>
            <dt className="font-semibold text-ink">Built with</dt>
            <dd className={body}>{study.stack.join(", ")}</dd>
            <dt className="font-semibold text-ink">Standard</dt>
            <dd className={body}>{study.standard}</dd>
            <dt className="font-semibold text-ink">Pages</dt>
            <dd className={body}>{study.scope}</dd>
            <dt className="font-semibold text-ink">Status</dt>
            <dd className={body}>
              {statusLabel}. {statusText}
            </dd>
            <dt className="font-semibold text-ink">Published</dt>
            <dd className={body}>
              <time dateTime={study.publishedAt}>{formatCaseStudyDate(study.publishedAt)}</time>
            </dd>
          </dl>
          <div>
            <h2 className="text-[1.15rem] font-semibold text-ink">Check the work</h2>
            <ul className="mt-4 space-y-3">
              {study.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer" className={externalLink}>
                    {l.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 max-w-3xl space-y-14">
          <section aria-labelledby="problem">
            <h2 id="problem" className={h2}>
              The problem
            </h2>
            <div className="mt-4 space-y-4">
              {study.problem.map((p) => (
                <p key={p} className={body}>
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="method">
            <h2 id="method" className={h2}>
              How I checked it
            </h2>
            <ul className={`${list} mt-4`}>
              {study.method.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="fixes" className="mt-16">
          <h2 id="fixes" className={h2}>
            The {study.fixes.length} fixes
          </h2>
          <p className={`${body} mt-4 max-w-3xl`}>
            Most serious first. Each one is its own small commit, so the maintainers can review or drop it on its own.
          </p>
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {study.fixes.map((f, i) => (
              <li key={f.title} className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
                <h3 className="text-[1.2rem] font-semibold leading-snug tracking-tight text-ink">
                  <span className="text-ink-soft">{i + 1}. </span>
                  {f.title}
                </h3>
                <dl className="mt-4 grid gap-x-4 gap-y-2 text-[0.98rem] sm:grid-cols-[7.5rem_1fr]">
                  <dt className="font-semibold text-ink">Rule</dt>
                  <dd className="text-ink-soft">WCAG {f.rule}</dd>
                  <dt className="font-semibold text-ink">Who it affects</dt>
                  <dd className="text-ink-soft">{f.who}</dd>
                  <dt className="font-semibold text-ink">Fix</dt>
                  <dd className="text-ink-soft">{f.fix}</dd>
                </dl>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="examples" className="mt-16">
          <h2 id="examples" className={h2}>
            Before and after
          </h2>
          <p className={`${body} mt-4 max-w-3xl`}>
            Three of the fixes, as they appear in the code. Lines are shortened to the part that changed.
          </p>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
            {study.examples.map((e) => (
              <FindingCard
                key={e.title}
                finding={{ ...e, status: caseStudyFixStatus(study) }}
                caption={`After: ${e.after}`}
              />
            ))}
          </div>
        </section>

        <div className="mt-16 max-w-3xl space-y-14">
          <section aria-labelledby="not-changed">
            <h2 id="not-changed" className={h2}>
              What I didn&apos;t change, and why
            </h2>
            <p className={`${body} mt-4`}>{study.notChanged.intro}</p>
            <ul className={`${list} mt-4`}>
              {study.notChanged.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="testing">
            <h2 id="testing" className={h2}>
              How it was tested
            </h2>
            <ul className={`${list} mt-4`}>
              {study.testing.done.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="mt-8 text-[1.2rem] font-semibold text-ink">Not tested yet</h3>
            <ul className={`${list} mt-3`}>
              {study.testing.notDone.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="your-store">
            <h2 id="your-store" className={h2}>
              What this means for your store
            </h2>
            <p className={`${body} mt-4`}>{study.forYourStore}</p>
          </section>
        </div>
      </article>
      <CtaBand headingId="case-study-cta-heading" />
    </>
  );
}
