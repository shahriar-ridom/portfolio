import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { profile, socials } from "@/data/profile";
import { eyebrow, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility statement",
  description: "How this site is built and tested for accessibility, what standard it aims for, and how to report a problem.",
  path: "/accessibility",
});

/** Update this date whenever the site is tested again. */
const lastReviewed = "December 2026";

const h2 = "text-[1.6rem] font-semibold tracking-tight text-ink";
const body = "mt-3 leading-relaxed text-ink-soft";
const list = "mt-3 list-disc space-y-2 pl-6 leading-relaxed text-ink-soft marker:text-ink-soft";

export default function AccessibilityPage() {
  return (
    <article className="max-w-3xl pb-8 pt-12 md:pt-20">
      <p className={eyebrow}>Accessibility statement</p>
      <h1 className="mt-3 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem]">
        This site should work for everyone.
      </h1>
      <p className="mt-5 text-[1.2rem] leading-relaxed text-ink-soft">
        I fix accessibility problems for a living, so this site is held to the same standard as the stores I work on.
        Last reviewed: {lastReviewed}.
      </p>

      <div className="mt-14 space-y-12">
        <section aria-labelledby="standard">
          <h2 id="standard" className={h2}>
            The standard
          </h2>
          <p className={body}>
            The site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
          </p>
        </section>

        <section aria-labelledby="built">
          <h2 id="built" className={h2}>
            How it&apos;s built
          </h2>
          <ul className={list}>
            <li>A skip link, clear landmarks and one heading outline on every page.</li>
            <li>A thick two-colour focus ring that stays visible on light and dark backgrounds.</li>
            <li>Text colours with a contrast ratio of at least 4.5 to 1, most above 7 to 1.</li>
            <li>Layouts that reflow at 400% zoom without sideways scrolling.</li>
            <li>Form fields with visible labels, and errors that say what to fix in words, not only colour.</li>
            <li>Animations that stop on their own, and none at all if you turn on reduced motion.</li>
            <li>No overlay widgets, and nothing that needs a mouse.</li>
          </ul>
        </section>

        <section aria-labelledby="tested">
          <h2 id="tested" className={h2}>
            How it&apos;s tested
          </h2>
          <ul className={list}>
            <li>An automated axe-core scan of every page type against WCAG 2.0, 2.1 and 2.2 A and AA rules.</li>
            <li>Colour contrast measured for every text colour pair.</li>
            <li>Manual checks with a keyboard alone, the NVDA screen reader and browser zoom.</li>
          </ul>
          <p className={body}>
            Automated tools find only part of the problems, which is why the manual checks matter.
          </p>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits" className={h2}>
            Known limits
          </h2>
          <p className={body}>
            Project drawings are decorative. Each project&apos;s page describes it in text, so nothing is lost without
            them. Links to GitHub and LinkedIn lead to sites I don&apos;t control.
          </p>
        </section>

        <section aria-labelledby="feedback">
          <h2 id="feedback" className={h2}>
            Found a problem?
          </h2>
          <p className={body}>
            Please tell me. Email{" "}
            <a className={textLink} href={socials.email.href}>
              {profile.email}
            </a>{" "}
            with the page and what went wrong, and I&apos;ll fix it.
          </p>
        </section>
      </div>
    </article>
  );
}
