import { caseStudyStatusLabel, type CaseStudy } from "@/data/case-studies";

/** Where the work stands upstream. Text, not colour alone, carries the meaning. */
export function CaseStudyStatus({ study }: { study: Pick<CaseStudy, "status" | "reviewer"> }) {
  const merged = study.status === "merged";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[0.85rem] text-ink-soft">
      <span aria-hidden className={`size-1.5 rounded-full ${merged ? "bg-pass" : "border border-ink-soft"}`} />
      {caseStudyStatusLabel(study)}
    </span>
  );
}
