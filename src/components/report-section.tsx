import { service } from "@/data/profile";
import { eyebrow, h2, sectionLead } from "@/lib/ui";
import { FindingCard, errorFinding } from "./finding-card";

export function ReportSection() {
  const { report } = service;
  return (
    <section id="report" aria-labelledby="report-heading" className="border-t border-line py-20 md:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className={eyebrow}>The report</p>
          <h2 id="report-heading" className={`${h2} mt-3`}>
            {report.heading}
          </h2>
          <p className={sectionLead}>{report.lead}</p>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {report.fields.map((f) => (
              <div key={f.term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink">{f.term}</dt>
                <dd className="leading-relaxed text-ink-soft">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <FindingCard
          finding={errorFinding}
          caption="Example of one finding. Your report lists every issue this way, in priority order."
          className="lg:mt-24"
        />
      </div>
    </section>
  );
}
