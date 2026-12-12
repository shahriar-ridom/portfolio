import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyArticle } from "@/components/case-study-article";
import { adminGetCaseStudy } from "@/db/queries";
import { requireAdmin } from "@/lib/auth";

// Admin is private and per-request, so it is allowed to block on navigation instead of showing a static shell.
export const instant = false;

/** Shows a case study, draft or not, exactly as the public page will. */
export default async function PreviewCaseStudyPage({ params }: PageProps<"/admin/case-studies/[id]/preview">) {
  await requireAdmin();
  const id = Number.parseInt((await params).id, 10);
  if (!Number.isInteger(id)) notFound();
  const study = await adminGetCaseStudy(id);
  if (!study) notFound();

  return (
    <>
      <div role="note" className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-highlight px-5 py-3 text-ink">
        <p className="font-semibold">
          Preview{study.published ? "" : " of a draft. Only you can see this page."}
        </p>
        <Link href={`/admin/case-studies/${study.id}`} className="font-semibold underline underline-offset-4">
          Back to editing
        </Link>
      </div>
      <CaseStudyArticle study={study} />
    </>
  );
}
