import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "@/components/case-study-card";
import { JsonLd } from "@/components/json-ld";
import { getCaseStudies } from "@/db/queries";
import { caseStudiesSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { eyebrow, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility case studies: WCAG 2.2 fixes",
  description:
    "Accessibility work on real Next.js stores, with every fix tied to its WCAG 2.2 rule and linked to the code so you can check it.",
  path: "/work",
});

export default async function WorkPage() {
  const studies = await getCaseStudies();
  return (
    <section aria-labelledby="work-page-heading" className="pt-8 md:pt-20">
      <JsonLd data={caseStudiesSchema(studies)} />
      <div className="max-w-2xl">
        <p className={eyebrow}>Case studies</p>
        <h1
          id="work-page-heading"
          className="mt-3 text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display"
        >
          Real fixes, in code you can check.
        </h1>
        <p className="mt-5 text-lead leading-relaxed text-ink-soft">
          Each case study shows what I found, the WCAG 2.2 rule it broke and how I fixed it, with links to the code so
          you can check every change yourself.
        </p>
      </div>
      {studies.length > 0 ? (
        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {studies.map((study) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} headingLevel={2} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-12 rounded-[24px] border border-line bg-surface p-8 text-ink-soft">
          The first case study is being written up. In the meantime, the{" "}
          <Link href="/services" className={textLink}>
            services page
          </Link>{" "}
          shows a sample finding from a report.
        </p>
      )}
      <p className="mt-12 max-w-2xl leading-relaxed text-ink-soft">
        Want to know what this would look like for your store?{" "}
        <Link href="/contact" className={textLink}>
          Tell me about it
        </Link>
        .
      </p>
    </section>
  );
}
