import Link from "next/link";
import { getFeaturedCaseStudies } from "@/db/queries";
import { h2, sectionLead, textLink } from "@/lib/ui";
import { CaseStudyCard, FormStudyCard } from "./case-study-card";

/** Home page: this site's own form first, then the case study featured in the admin panel. */
export async function CaseStudySection() {
  const studies = (await getFeaturedCaseStudies()).slice(0, 1);

  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="border-t border-line py-14 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="case-studies-heading" className={h2}>
            Work you can check
          </h2>
          <p className={sectionLead}>
            Each one shows what was wrong, what I changed and the code behind it.
          </p>
        </div>
        <Link href="/work" className={textLink}>
          See all case studies
        </Link>
      </div>
      <ul className={`mt-8 grid gap-6 md:mt-12 ${studies.length > 0 ? "lg:grid-cols-2" : "lg:max-w-3xl"}`}>
        <li>
          <FormStudyCard />
        </li>
        {studies.map((s) => (
          <li key={s.slug}>
            <CaseStudyCard study={s} />
          </li>
        ))}
      </ul>
    </section>
  );
}
