import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/case-study-types";
import { CaseStudyStatus } from "./case-study-status";

type CardStudy = Pick<CaseStudy, "slug" | "title" | "summary" | "status" | "reviewer" | "standard" | "stack" | "fixes">;

/** One case study in a list: the whole card is a single link, so it's one tab stop. */
export function CaseStudyCard({ study, headingLevel = 3 }: { study: CardStudy; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-[24px] border border-line bg-surface p-7 transition-[border-color,box-shadow] hover:border-ink hover:shadow-[6px_6px_0_var(--color-highlight)] sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <CaseStudyStatus study={study} />
        <span className="font-mono text-[0.8rem] text-ink-soft">{study.fixes.length} fixes</span>
      </div>
      <Heading className="mt-5 text-[1.45rem] font-semibold leading-snug tracking-tight text-ink sm:text-[1.6rem]">
        <Link
          href={`/work/${study.slug}`}
          className="underline decoration-transparent decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-[24px] group-hover:decoration-ink"
        >
          {study.title}
        </Link>
      </Heading>
      <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{study.summary}</p>
      <p className="mt-6 font-mono text-[0.8rem] text-ink-soft">
        {[study.standard, study.stack[0]].filter(Boolean).join(" · ")}
      </p>
      <p aria-hidden className="mt-4 inline-flex items-center gap-1.5 font-semibold text-ink">
        Read the case study
        <ArrowRight size={18} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
      </p>
    </article>
  );
}
