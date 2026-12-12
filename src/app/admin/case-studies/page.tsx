import Link from "next/link";
import { adminListCaseStudies } from "@/db/queries";
import { requireAdmin } from "@/lib/auth";
import { caseStudyStatusLabel, formatCaseStudyDate } from "@/lib/case-study-types";
import { AdminNav } from "@/components/admin/admin-nav";
import { DeleteButton } from "@/components/admin/delete-button";
import { buttonPrimary } from "@/components/admin/styles";

// Admin is private and per-request, so it is allowed to block on navigation instead of showing a static shell.
export const instant = false;

const link = "inline-flex min-h-10 items-center text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink";

export default async function AdminCaseStudiesPage() {
  await requireAdmin();
  const rows = await adminListCaseStudies();

  return (
    <section className="pb-10 pt-10">
      <AdminNav current="/admin/case-studies" />
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[2rem] font-semibold tracking-tight text-ink">Case studies</h1>
          <p className="mt-1 text-ink-soft">
            {rows.length} total, {rows.filter((r) => r.published).length} published.
          </p>
        </div>
        <Link href="/admin/case-studies/new" className={buttonPrimary}>
          Add case study
        </Link>
      </div>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {rows.length === 0 && (
          <li className="py-8 text-ink-soft">
            No case studies yet. Add one, or load the Saleor case study with <code className="font-mono">npm run db:seed</code>.
          </li>
        )}
        {rows.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <p className="font-semibold text-ink">
                {c.title}
                <span className={`ml-2 rounded-full px-2 py-0.5 text-[0.78rem] font-semibold ${c.published ? "bg-pass-wash text-pass" : "border border-line text-ink-soft"}`}>
                  {c.published ? "Published" : "Draft"}
                </span>
                {c.featured && <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[0.78rem] font-normal text-ink-soft">Featured</span>}
              </p>
              <p className="text-[0.9rem] text-ink-soft">
                /work/{c.slug} · {caseStudyStatusLabel(c)} · {c.fixes.length} fixes · updated {formatCaseStudyDate(c.updatedAt)}
              </p>
            </div>
            <div className="flex items-center gap-5 text-[0.95rem]">
              <Link href={`/admin/case-studies/${c.id}/preview`} className={link}>
                Preview<span className="sr-only"> {c.title}</span>
              </Link>
              <Link href={`/admin/case-studies/${c.id}`} className={link}>
                Edit<span className="sr-only"> {c.title}</span>
              </Link>
              <DeleteButton id={c.id} name={c.title} kind="caseStudy" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
