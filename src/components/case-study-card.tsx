import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { formStudy } from "@/data/email-repair";
import type { CaseStudy } from "@/lib/case-study-types";
import { CaseStudyStatus } from "./case-study-status";

/** One piece of work in a list: the whole card is a single link, so it's one tab stop. */
function WorkCard({
  href,
  title,
  summary,
  status,
  headingLevel,
}: {
  href: string;
  title: string;
  summary: string;
  status: ReactNode;
  headingLevel: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-[24px] border border-line bg-surface p-7 hover:border-ink sm:p-8">
      <div className="flex">{status}</div>
      <Heading className="mt-5 text-h3 font-semibold text-ink">
        <Link
          href={href}
          className="underline decoration-transparent decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-[24px] group-hover:decoration-ink"
        >
          {title}
        </Link>
      </Heading>
      <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{summary}</p>
      <p aria-hidden className="mt-6 inline-flex items-center gap-1.5 font-semibold text-ink">
        Read the case study
        <ArrowRight size={18} strokeWidth={1.75} className="transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
      </p>
    </article>
  );
}

type CardStudy = Pick<CaseStudy, "slug" | "title" | "summary" | "status" | "reviewer">;

/** A case study from the database. */
export function CaseStudyCard({ study, headingLevel = 3 }: { study: CardStudy; headingLevel?: 2 | 3 }) {
  return (
    <WorkCard
      href={`/work/${study.slug}`}
      title={study.title}
      summary={study.summary}
      headingLevel={headingLevel}
      status={<CaseStudyStatus study={study} />}
    />
  );
}

/** The write-up of this site's own contact form. */
export function FormStudyCard({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  return (
    <WorkCard
      href={formStudy.path}
      title={formStudy.title}
      summary={formStudy.cardSummary}
      headingLevel={headingLevel}
      status={
        <span className="inline-flex items-center rounded-full border border-line-strong px-3 py-1 text-secondary text-ink-soft">
          {formStudy.badge}
        </span>
      }
    />
  );
}
