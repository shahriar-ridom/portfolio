import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { aboutSchema } from "@/lib/schema";
import { about, profile, socials } from "@/data/profile";
import { eyebrow, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Shahriar Ridom: a Next.js and React developer who finds and fixes accessibility problems in online stores, and builds native Linux tools in Rust on the side.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutSchema} />
      <div className="grid gap-12 pb-12 pt-12 md:pt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <header className="lg:sticky lg:top-10 lg:self-start">
          <p className={eyebrow}>About</p>
          <h1 className="mt-3 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem]">
            Hi, I&apos;m {profile.name}.
          </h1>
          <p className="mt-5 text-[1.125rem] text-ink-soft">
            {profile.role}. Based in {profile.location}.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href={socials.github.href} target="_blank" rel="noreferrer" className={textLink}>
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={socials.linkedin.href} target="_blank" rel="noreferrer" className={textLink}>
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={socials.email.href} className={textLink}>
                Email
              </a>
            </li>
          </ul>
        </header>

        <div className="max-w-2xl space-y-16">
          <section aria-label="Introduction" className="space-y-5 text-[1.2rem] leading-[1.7] text-ink">
            {about.introduction.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section aria-labelledby="approach">
            <h2 id="approach" className="text-[1.75rem] font-semibold tracking-tight text-ink">
              How I work
            </h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              {about.approach.map((a) => (
                <div key={a.title} className="rounded-3xl border border-line bg-surface p-6">
                  <dt className="text-[1.1rem] font-semibold text-ink">{a.title}</dt>
                  <dd className="mt-2 leading-relaxed text-ink-soft">{a.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="toolbox">
            <h2 id="toolbox" className="text-[1.75rem] font-semibold tracking-tight text-ink">
              Tools I use
            </h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {about.toolbox.map((g) => (
                <div key={g.group} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-ink">{g.group}</dt>
                  <dd className="text-ink-soft">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
