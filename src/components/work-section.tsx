import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects, getProjects } from "@/db/queries";
import { profile, socials } from "@/data/profile";
import { eyebrow, h2, textLink } from "@/lib/ui";

/** Honest proof without client names: this site itself, its public code, and real projects. */
export async function WorkSection() {
  const featured = await getFeaturedProjects();
  const shown = featured.length > 0 ? featured : (await getProjects()).slice(0, 3);

  return (
    <section id="proof" aria-labelledby="proof-heading" className="border-t border-line py-20 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p className={eyebrow}>Proof you can check</p>
          <h2 id="proof-heading" className={`${h2} mt-3`}>
            Test this site before you trust me.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-[1.125rem] leading-relaxed text-ink-soft">
            <p>
              Press Tab to move through this page, zoom it to 400%, or turn on a screen reader. I built it to the
              same WCAG 2.2 AA standard I use on stores, and its code is public, so you can see how I work before we
              talk.
            </p>
            <p>
              I&apos;m {profile.name}, a Next.js and React developer based in {profile.location}. I work by email and
              pull requests, so we don&apos;t need to be online at the same time.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <Link href="/accessibility" className={textLink}>
                Read this site&apos;s accessibility statement
              </Link>
            </li>
            <li>
              <a href={socials.source.href} target="_blank" rel="noreferrer" className={textLink}>
                See the source code on GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <Link href="/about" className={textLink}>
                More about me
              </Link>
            </li>
          </ul>
        </div>

        {shown.length > 0 && (
          <div className="rounded-[28px] border border-line bg-surface p-7 sm:p-8">
            <h3 className="text-[1.25rem] font-semibold tracking-tight text-ink">Other things I&apos;ve built</h3>
            <p className="mt-1 text-[0.98rem] text-ink-soft">Software I build outside client work.</p>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {shown.map((p) => (
                <li key={p.slug} className="py-4">
                  <Link href={`/projects/${p.slug}`} className="group flex items-start justify-between gap-4">
                    <span>
                      <span className="block font-semibold text-ink underline decoration-transparent underline-offset-4 group-hover:decoration-ink">
                        {p.name}
                      </span>
                      <span className="mt-0.5 block text-[0.95rem] text-ink-soft">{p.tech.join(", ")}</span>
                    </span>
                    <ArrowRight size={18} strokeWidth={1.75} aria-hidden className="mt-1 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/projects" className={`${textLink} mt-5 inline-block`}>
              View all projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
