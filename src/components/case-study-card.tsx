import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/case-studies";
import { CaseStudyStatus } from "./case-study-status";

/** One case study in a list: the whole card is a single link, so it's one tab stop. */
export function CaseStudyCard({ study, headingLevel = 3 }: { study: CaseStudy; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-[28px] border border-line bg-surface p-7 transition-colors hover:border-line-strong sm:p-9">
      <CaseStudyStatus study={study} />
      <Heading className="mt-4 text-[1.45rem] font-semibold leading-snug tracking-tight text-ink sm:text-[1.65rem]">
        <Link
          href={`/work/${study.slug}`}
          className="underline decoration-transparent underline-offset-4 after:absolute after:inset-0 after:rounded-[28px] group-hover:decoration-ink"
        >
          {study.title}
        </Link>
      </Heading>
      <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{study.summary}</p>
      <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-[0.95rem] text-ink-soft">
        <span>{study.fixes.length} fixes</span>
        <span aria-hidden>·</span>
        <span>{study.standard}</span>
        <span aria-hidden>·</span>
        <span>{study.stack[0]}</span>
      </p>
      <p aria-hidden className="mt-5 inline-flex items-center gap-1.5 font-semibold text-ink">
        Read the case study
        <ArrowRight size={18} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
      </p>
    </article>
  );
}
