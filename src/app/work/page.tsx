import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "@/components/case-study-card";
import { JsonLd } from "@/components/json-ld";
import { caseStudies } from "@/data/case-studies";
import { caseStudiesSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Case studies",
  description:
    "Accessibility work on real Next.js stores, with every fix tied to its WCAG 2.2 rule and linked to the code so you can check it.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <section aria-labelledby="work-page-heading" className="pt-12 md:pt-20">
      <JsonLd data={caseStudiesSchema} />
      <div className="max-w-2xl">
        <h1
          id="work-page-heading"
          className="text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem]"
        >
          Case studies.
        </h1>
        <p className="mt-5 text-[1.125rem] leading-relaxed text-ink-soft">
          Accessibility work on real Next.js stores. Each one shows what I found, the WCAG 2.2 rule it broke and how
          I fixed it, with links to the code so you can check every change yourself.
        </p>
      </div>
      <ul className="mt-12 grid gap-6 lg:grid-cols-2">
        {caseStudies.map((study) => (
          <li key={study.slug}>
            <CaseStudyCard study={study} headingLevel={2} />
          </li>
        ))}
      </ul>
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
