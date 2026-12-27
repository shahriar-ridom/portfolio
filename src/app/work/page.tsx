import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard, FormStudyCard } from "@/components/case-study-card";
import { JsonLd } from "@/components/json-ld";
import { getCaseStudies } from "@/db/queries";
import { caseStudiesSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Case studies: form email and accessibility fixes",
  description:
    "Contact form email and accessibility work you can check: what was wrong, what changed, how it was tested and the code behind each fix.",
  path: "/work",
});

export default async function WorkPage() {
  const studies = await getCaseStudies();
  return (
    <section aria-labelledby="work-page-heading" className="pt-8 md:pt-20">
      <JsonLd data={caseStudiesSchema(studies)} />
      <div className="max-w-2xl">
        <h1
          id="work-page-heading"
          className="text-balance text-h2-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display"
        >
          Real fixes, in code you can check.
        </h1>
        <p className="mt-5 text-lead leading-relaxed text-ink-soft">
          Each case study shows what was wrong, what I changed and how I tested it, with links to the code so you can
          check it yourself.
        </p>
      </div>
      <ul className="mt-12 grid gap-6 lg:grid-cols-2">
        <li>
          <FormStudyCard headingLevel={2} />
        </li>
        {studies.map((study) => (
          <li key={study.slug}>
            <CaseStudyCard study={study} headingLevel={2} />
          </li>
        ))}
      </ul>
      <p className="mt-12 max-w-2xl leading-relaxed text-ink-soft">
        Have a form or a store with a problem like these?{" "}
        <Link href="/contact" className={textLink}>
          Tell me about it
        </Link>
        .
      </p>
    </section>
  );
}
