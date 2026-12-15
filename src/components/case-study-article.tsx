import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  caseStudyFixStatus,
  caseStudyStatusSentence,
  formatCaseStudyDate,
  type CaseStudy,
} from "@/lib/case-study-types";
import { bleed } from "@/lib/ui";
import { CaseStudyStatus } from "./case-study-status";
import { ExampleCard } from "./example-card";
import { Prose } from "./prose";

const h2 = "text-h2 font-semibold leading-tight tracking-tight text-ink sm:text-h2";
const label = "font-mono text-meta uppercase tracking-[0.1em]";
const externalLink =
  "inline-flex items-center gap-1.5 font-semibold text-white underline decoration-white/40 decoration-2 underline-offset-4 hover:decoration-highlight";

function Section({ id, title, children, wide = false }: { id: string; title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <section aria-labelledby={id} className={`mt-12 min-w-0 md:mt-16 ${wide ? "" : "max-w-3xl"}`}>
      <h2 id={id} className={h2}>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="bg-surface p-5 sm:p-6">
      <dt className={`${label} text-ink-soft`}>{term}</dt>
      <dd className="mt-2 leading-relaxed text-ink">{children}</dd>
    </div>
  );
}

/** The full case study page body. Shared by the public page and the admin preview, so a preview is exactly what goes live. */
export function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const fixStatus = caseStudyFixStatus(study);
  return (
    <article className="pb-6 pt-4 md:pt-10">
      <nav aria-label="Breadcrumb">
        <Link href="/work" className="inline-flex min-h-11 items-center gap-1.5 text-body text-ink-soft hover:text-ink">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden /> All case studies
        </Link>
      </nav>

      <header className={`on-night ${bleed} mt-2 bg-night px-5 py-10 text-white sm:mt-4 sm:px-10 sm:py-14`}>
        <CaseStudyStatus study={study} onNight />
        <h1 className="mt-5 max-w-4xl text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] sm:text-h1">
          {study.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lead leading-relaxed text-night-soft">{study.summary}</p>
        {study.links.length > 0 && (
          <div className="mt-8 border-t border-white/15 pt-6">
            <p className={`${label} text-night-soft`}>Check the work</p>
            <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-3">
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
        )}
      </header>

      <dl className="mt-8 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        <Fact term="Project">
          {study.projectUrl ? (
            <a href={study.projectUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-ink">
              {study.projectName}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="font-semibold">{study.projectName}</span>
          )}
          {study.projectDescription && <span className="mt-1 block text-ink-soft">{study.projectDescription}</span>}
        </Fact>
        {study.stack.length > 0 && <Fact term="Built with">{study.stack.join(", ")}</Fact>}
        {study.standard && <Fact term="Standard">{study.standard}</Fact>}
        {study.scope && <Fact term="Pages checked">{study.scope}</Fact>}
        <Fact term="Status">{caseStudyStatusSentence(study)}</Fact>
        <Fact term="Published">
          <time dateTime={study.publishedAt}>{formatCaseStudyDate(study.publishedAt)}</time>
        </Fact>
      </dl>

      <Section id="problem" title="The problem">
        <Prose text={study.problem} />
      </Section>

      {study.method && (
        <Section id="method" title="How I checked it">
          <Prose text={study.method} />
        </Section>
      )}

      {study.fixes.length > 0 && (
        <Section id="fixes" title={`The ${study.fixes.length} ${study.fixes.length === 1 ? "fix" : "fixes"}`} wide>
          <ol className="grid gap-4 md:grid-cols-2 [&>li]:min-w-0">
            {study.fixes.map((f, i) => (
              <li key={i} className="rounded-[20px] border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-highlight font-mono text-secondary font-semibold text-ink">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lead font-semibold leading-snug tracking-tight text-ink">
                      <span className="sr-only">{i + 1}. </span>
                      {f.title}
                    </h3>
                    <p className={`${label} mt-2 text-ink-soft`}>WCAG {f.rule}</p>
                  </div>
                </div>
                <dl className="mt-4 grid gap-x-4 gap-y-2 text-body sm:grid-cols-[7.5rem_1fr]">
                  {f.who && (
                    <>
                      <dt className="font-semibold text-ink">Who it affects</dt>
                      <dd className="text-ink-soft">{f.who}</dd>
                    </>
                  )}
                  {f.fix && (
                    <>
                      <dt className="font-semibold text-ink">Fix</dt>
                      <dd className="text-ink-soft">{f.fix}</dd>
                    </>
                  )}
                </dl>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {study.examples.length > 0 && (
        <Section id="examples" title="Before and after" wide>
          <p className="max-w-3xl leading-relaxed text-ink-soft">
            {study.examples.length === 1 ? "One of the fixes" : `${study.examples.length} of the fixes`}, as they appear in
            the code. Lines are shortened to the part that changed.
          </p>
          <div className="mt-6 grid gap-6 [&>*]:min-w-0">
            {study.examples.map((e, i) => (
              <ExampleCard key={i} example={e} status={fixStatus} index={i} />
            ))}
          </div>
        </Section>
      )}

      {study.images.length > 0 && (
        <Section id="screenshots" title="Screenshots" wide>
          <div className="grid gap-6 md:grid-cols-2 [&>*]:min-w-0">
            {study.images.map((img) => (
              <figure key={img.key} className="overflow-hidden rounded-[20px] border border-line bg-surface">
                {/* Images are already sized and compressed on upload, and served from Cloudflare R2. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" className="h-auto w-full" />
                {img.caption && <figcaption className="px-5 py-3 text-body text-ink-soft">{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </Section>
      )}

      {study.notChanged && (
        <Section id="not-changed" title="What I didn't change, and why">
          <Prose text={study.notChanged} />
        </Section>
      )}

      {(study.testing || study.notTested) && (
        <Section id="testing" title="How it was tested">
          <Prose text={study.testing} />
          {study.notTested && (
            <div className="mt-6 rounded-[20px] border border-line bg-highlight-wash p-6">
              <h3 className="font-semibold text-ink">Not tested yet</h3>
              <Prose text={study.notTested} className="mt-3 text-ink" />
            </div>
          )}
        </Section>
      )}

      {study.forYourStore && (
        <Section id="your-store" title="What this means for your store">
          <Prose text={study.forYourStore} />
        </Section>
      )}
    </article>
  );
}
