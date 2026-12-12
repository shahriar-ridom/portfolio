import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyForm } from "@/components/admin/case-study-form";
import { adminGetCaseStudy } from "@/db/queries";
import { requireAdmin } from "@/lib/auth";
import { r2Config } from "@/lib/r2";

// Admin is private and per-request, so it is allowed to block on navigation instead of showing a static shell.
export const instant = false;

export default async function EditCaseStudyPage({ params }: PageProps<"/admin/case-studies/[id]">) {
  await requireAdmin();
  const id = Number.parseInt((await params).id, 10);
  if (!Number.isInteger(id)) notFound();
  const study = await adminGetCaseStudy(id);
  if (!study) notFound();
  const { id: _id, updatedAt: _updated, ...initial } = study;
  void _id;
  void _updated;

  return (
    <section className="pb-10 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin/case-studies" className="text-[0.95rem] text-ink-soft hover:text-ink">
          ← All case studies
        </Link>
        <Link href={`/admin/case-studies/${study.id}/preview`} className="text-[0.95rem] text-ink underline decoration-line-strong underline-offset-4">
          Preview this case study
        </Link>
      </div>
      <h1 className="mb-8 mt-4 text-[2rem] font-semibold tracking-tight text-ink">Edit {study.title}</h1>
      <CaseStudyForm id={study.id} initial={initial} uploadsEnabled={r2Config() !== null} />
    </section>
  );
}
