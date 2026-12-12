import Link from "next/link";
import { getFeaturedCaseStudies } from "@/db/queries";
import { eyebrow, h2, sectionLead, textLink } from "@/lib/ui";
import { CaseStudyCard } from "./case-study-card";

/** Featured case studies on the home page, chosen in the admin panel. Hidden until one is published. */
export async function CaseStudySection() {
  const studies = (await getFeaturedCaseStudies()).slice(0, 2);
  if (studies.length === 0) return null;

  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="border-t border-line py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className={eyebrow}>Case studies</p>
          <h2 id="case-studies-heading" className={`${h2} mt-3`}>
            The work, on real stores.
          </h2>
          <p className={sectionLead}>Every finding, the rule it broke and the code I changed, so you can check it yourself.</p>
        </div>
        <Link href="/work" className={textLink}>
          See all case studies
        </Link>
      </div>
      <ul className={`mt-10 grid gap-6 ${studies.length > 1 ? "lg:grid-cols-2" : "lg:max-w-3xl"}`}>
        {studies.map((s) => (
          <li key={s.slug}>
            <CaseStudyCard study={s} />
          </li>
        ))}
      </ul>
    </section>
  );
}
