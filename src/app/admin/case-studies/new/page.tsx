import Link from "next/link";
import { CaseStudyForm } from "@/components/admin/case-study-form";
import { requireAdmin } from "@/lib/auth";
import { blankCaseStudy } from "@/lib/case-study-form";
import { r2Config } from "@/lib/r2";

// Admin is private and per-request, so it is allowed to block on navigation instead of showing a static shell.
export const instant = false;

export default async function NewCaseStudyPage() {
  await requireAdmin();
  return (
    <section className="pb-10 pt-10">
      <Link href="/admin/case-studies" className="text-[0.95rem] text-ink-soft hover:text-ink">
        ← All case studies
      </Link>
      <h1 className="mb-8 mt-4 text-[2rem] font-semibold tracking-tight text-ink">Add case study</h1>
      <CaseStudyForm initial={blankCaseStudy()} uploadsEnabled={r2Config() !== null} />
    </section>
  );
}
