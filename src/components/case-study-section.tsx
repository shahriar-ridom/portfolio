import Link from "next/link";
import { caseStudies } from "@/data/case-studies";
import { eyebrow, h2, sectionLead, textLink } from "@/lib/ui";
import { CaseStudyCard } from "./case-study-card";

/** Real work right after the example report, so a store owner can see the method applied. */
export function CaseStudySection() {
  const [featured] = caseStudies;
  if (!featured) return null;

  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="border-t border-line py-20 md:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className={eyebrow}>Case study</p>
          <h2 id="case-studies-heading" className={`${h2} mt-3`}>
            The same work, on a real Next.js store.
          </h2>
          <p className={sectionLead}>
            I checked the shopping path of {featured.project.name}, {featured.reviewer}&apos;s open-source Next.js
            storefront, and sent {featured.fixes.length} fixes as a public pull request. You can read every finding
            and every line I changed.
          </p>
          <p className="mt-8">
            <Link href="/work" className={textLink}>
              See all case studies
            </Link>
          </p>
        </div>
        <CaseStudyCard study={featured} />
      </div>
    </section>
  );
}
