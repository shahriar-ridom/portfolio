import { caseStudyStatusLabel, type CaseStudy } from "@/lib/case-study-types";

/** Where the work stands. Text, not colour alone, carries the meaning. */
export function CaseStudyStatus({ study, onNight = false }: { study: Pick<CaseStudy, "status" | "reviewer">; onNight?: boolean }) {
  const done = study.status === "merged" || study.status === "delivered";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-secondary ${
        onNight ? "border-white/25 text-night-soft" : "border-line-strong text-ink-soft"
      }`}
    >
      <span aria-hidden className={`size-2 rounded-full ${done ? "bg-pass" : onNight ? "bg-highlight" : "border-2 border-ink-soft"}`} />
      {caseStudyStatusLabel(study)}
    </span>
  );
}
