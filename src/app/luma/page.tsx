import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Download, Plus } from "lucide-react";
import { CopyCommand } from "@/components/copy-command";
import { Github } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import {
  luma,
  lumaFaq,
  lumaFeatures,
  lumaInstall,
  lumaMore,
  lumaRepo,
  lumaSafety,
  lumaShortcuts,
  lumaShots,
  lumaWhy,
  type LumaShot,
} from "@/data/luma";
import { siteUrl } from "@/data/profile";
import { getLumaRelease } from "@/lib/luma-release";
import { lumaSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { bleed, button, eyebrow, eyebrowNight, h2, sectionLead, textLink } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Luma, a native Linux file manager",
  description: luma.description,
  path: "/luma",
  imageBase: "/luma",
});

const shotPath = (file: string, width: number) => `/images/luma/${file}-${width}.webp`;

/**
 * A real screenshot from a Luma build, 1240×840 logical pixels taken at 2× scale. The window's own
 * rounded corners are in the image, so the frame only follows them; it never adds a second border.
 */
function Shot({
  shot,
  sizes,
  priority = false,
  className = "",
}: {
  shot: LumaShot;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP set; next/image adds nothing here
    <img
      src={shotPath(shot.file, 1240)}
      srcSet={[640, 1240, 2480].map((w) => `${shotPath(shot.file, w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={1240}
      height={840}
      alt={shot.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`block h-auto w-full rounded-[0.97%/1.43%] ${className}`}
    />
  );
}

function Keys({ keys }: { keys: readonly string[] }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1 align-middle">
      {keys.map((k, i) => (
        <span key={`${k}-${i}`} className="inline-flex items-center gap-1">
          {i > 0 && (
            <span aria-hidden className="text-meta text-ink-soft">
              +
            </span>
          )}
          <kbd className="inline-flex min-w-7 items-center justify-center rounded-md border border-line-strong bg-surface px-1.5 font-mono text-meta leading-6 text-ink shadow-[inset_0_-1px_0_var(--color-line-strong)]">
            {k}
          </kbd>
        </span>
      ))}
    </span>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function LumaPage() {
  const release = await getLumaRelease();
  const released = release.publishedAt ? dateFormat.format(new Date(release.publishedAt)) : null;
  const firstDownload = release.downloads.find((d) => d.fileName)?.href ?? release.url;

  return (
    <article className="pb-6 pt-10 md:pt-16">
      <JsonLd
        data={lumaSchema({
          name: luma.name,
          description: luma.description,
          license: luma.license,
          repo: lumaRepo,
          version: release.version,
          downloadUrl: firstDownload,
          screenshots: [lumaShots.list, lumaShots.grid, lumaShots.quickLook, lumaShots.convert].map(
            (s) => `${siteUrl}${shotPath(s.file, 1240)}`,
          ),
        })}
      />

      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-secondary text-ink-soft">
          <li>
            <Link href="/projects" className="inline-flex min-h-11 items-center hover:text-ink hover:underline">
              Side projects
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <span aria-current="page" className="text-ink">
              Luma
            </span>
          </li>
        </ol>
      </nav>

      {/* Hero: name, promise, one download action, then the app itself. */}
      <header className="mt-4 grid gap-6 md:mt-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
        <div>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- 64px app icon */}
            <img
              src="/images/luma/luma-icon-192.webp"
              width={64}
              height={64}
              alt=""
              className="size-14 sm:size-16"
              fetchPriority="high"
            />
            <p className={eyebrow}>File manager for Linux</p>
          </div>
          <h1 className="animate-slide mt-6 text-h1 font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-display lg:text-hero">
            Luma
          </h1>
          <p
            className="animate-rise mt-4 max-w-[22ch] text-h3 font-semibold leading-[1.2] text-ink sm:text-h2"
            style={{ ["--delay" as string]: "50ms" }}
          >
            {luma.tagline}
          </p>
        </div>
        <div className="animate-rise" style={{ ["--delay" as string]: "100ms" }}>
          <p className="max-w-[62ch] text-lead text-ink-soft">{luma.summary}</p>
          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a href="#download" className={button.primary}>
              <Download size={18} strokeWidth={2} aria-hidden />
              Download for Linux
            </a>
            <a href={lumaRepo} target="_blank" rel="noreferrer" className={button.secondary}>
              <Github size={18} />
              View the source<span className="sr-only"> on GitHub (opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-5 text-secondary text-ink-soft">
            {release.version ? `Version ${release.version}` : "Latest release"}
            {released && <>, released {released}</>}. Free and open source under {luma.license}. For x86_64 and ARM64.
          </p>
        </div>
      </header>

      <figure className="animate-rise mt-10 md:mt-14" style={{ ["--delay" as string]: "150ms" }}>
        <div className="mr-2.5 rounded-[0.97%/1.43%] shadow-[10px_10px_0_var(--color-highlight)] sm:mr-3.5 sm:shadow-[14px_14px_0_var(--color-highlight)]">
          <Shot shot={lumaShots.list} sizes="(min-width: 1280px) 1184px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)" priority />
        </div>
        <figcaption className="mt-5 text-secondary text-ink-soft sm:mt-6">
          Luma 0.7 in dark mode. Every picture on this page is a real screenshot.
        </figcaption>
      </figure>

      {/* Why: the README's four reasons, framed as one L1 panel with hairlines. */}
      <section aria-labelledby="why-heading" className="pt-16 md:pt-24">
        <p className={eyebrow}>Why Luma</p>
        <h2 id="why-heading" className={`${h2} mt-3 max-w-[22ch]`}>
          Finder&apos;s polish, Dolphin&apos;s power.
        </h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {lumaWhy.map((w) => (
            <li key={w.title} className="bg-surface p-5 sm:p-6">
              <h3 className="text-lead font-semibold text-ink">{w.title}</h3>
              <p className="mt-2 text-secondary leading-relaxed text-ink-soft sm:text-body">{w.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Features: alternating text and screenshot rows. */}
      <section aria-labelledby="features-heading" className="pt-16 md:pt-24">
        <p className={eyebrow}>Features</p>
        <h2 id="features-heading" className={`${h2} mt-3`}>
          What Luma does.
        </h2>
        <div className="mt-4">
          {lumaFeatures.map((f, i) => (
            <div
              key={f.id}
              id={f.id}
              className="grid scroll-mt-24 items-center gap-8 border-t border-line py-12 first:border-t-0 first:pt-8 md:py-16 md:first:pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="font-mono text-meta font-semibold uppercase tracking-[0.12em] text-ink-soft">{f.eyebrow}</p>
                <h3 className="mt-3 text-h3 font-semibold leading-[1.2] text-ink sm:text-h2">{f.title}</h3>
                <p className="mt-4 max-w-[60ch] text-body leading-relaxed text-ink-soft">{f.body}</p>
                <ul className="mt-6 space-y-3">
                  {f.points.map((p) => (
                    <li key={p.text} className="flex gap-3 text-body text-ink">
                      <Check size={18} strokeWidth={2.25} aria-hidden className="mt-1 shrink-0 text-pass" />
                      <span>
                        {p.text}
                        {"keys" in p && p.keys && (
                          <>
                            {" "}
                            <Keys keys={p.keys} />
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <figure className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="rounded-[0.97%/1.43%] shadow-[0_1px_3px_rgba(21,24,29,0.06),0_8px_24px_rgba(21,24,29,0.06)]">
                  <Shot shot={f.shot} sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, calc(100vw - 2.5rem)" />
                </div>
              </figure>
            </div>
          ))}
        </div>
      </section>

      {/* Everything else, with two more screenshots. */}
      <section aria-labelledby="more-heading" className="border-t border-line pt-16 md:pt-24">
        <p className={eyebrow}>And more</p>
        <h2 id="more-heading" className={`${h2} mt-3`}>
          The rest of the toolbox.
        </h2>
        <p className={sectionLead}>Tools you would usually install separately, in the same window.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-6">
          {[
            { shot: lumaShots.gallery, caption: "Gallery view, with a filmstrip of the folder." },
            { shot: lumaShots.menu, caption: "The right-click menu, with Git badges on changed files." },
          ].map((s) => (
            <figure key={s.shot.file}>
              <div className="rounded-[0.97%/1.43%] shadow-[0_1px_3px_rgba(21,24,29,0.06),0_8px_24px_rgba(21,24,29,0.06)]">
                <Shot shot={s.shot} sizes="(min-width: 1280px) 580px, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
              </div>
              <figcaption className="mt-3 text-secondary text-ink-soft">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {lumaMore.map((m) => (
            <li key={m.title} className="bg-surface p-5 sm:p-6">
              <h3 className="text-body font-semibold text-ink">{m.title}</h3>
              <p className="mt-1.5 text-secondary leading-relaxed text-ink-soft">{m.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Safety: the promises that matter most for a file manager. */}
      <section aria-labelledby="safety-heading" className={`on-night ${bleed} mt-16 bg-night px-5 py-12 text-white sm:px-10 sm:py-14 md:mt-24 lg:px-14 lg:py-16`}>
        <p className={eyebrowNight}>Safety</p>
        <h2 id="safety-heading" className="mt-4 max-w-[20ch] text-h2 font-semibold leading-[1.15] tracking-tight sm:text-h2-lg">
          Careful with your files.
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {lumaSafety.map((s) => (
            <li key={s.title} className="flex gap-3">
              <Check size={20} strokeWidth={2.25} aria-hidden className="mt-0.5 shrink-0 text-highlight" />
              <div>
                <h3 className="text-lead font-semibold">{s.title}</h3>
                <p className="mt-1.5 max-w-[48ch] text-body leading-relaxed text-night-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Download: one row per package type, framed as an L1 list with hairlines. */}
      <section id="download" aria-labelledby="download-heading" className="scroll-mt-24 pt-16 md:pt-24">
        <p className={eyebrow}>Download</p>
        <h2 id="download-heading" className={`${h2} mt-3`}>
          Get Luma.
        </h2>
        <p className={sectionLead}>Paste one command into a terminal, or download a package yourself.</p>
        <div className="mt-8 rounded-[24px] border border-line bg-surface p-5 sm:p-6">
          <h3 className="text-body font-semibold text-ink">Install with one command</h3>
          <p className="mt-1 max-w-[70ch] text-secondary text-ink-soft">
            {lumaInstall.body}{" "}
            <a href={lumaInstall.script} target="_blank" rel="noreferrer" className={textLink}>
              Read the script<span className="sr-only"> on GitHub (opens in a new tab)</span>
            </a>
            .
          </p>
          <div className="mt-4">
            <CopyCommand command={lumaInstall.command} label="one-line" />
          </div>
        </div>
        <h3 className="mt-10 text-body font-semibold text-ink">Or download a package</h3>
        <p className="mt-1 text-secondary text-ink-soft">
          Download the file for your distribution, then run its command in the folder you saved it to.
          {release.version && ` These links are for version ${release.version} on x86_64.`}
        </p>
        <ul className="mt-4 divide-y divide-line overflow-hidden rounded-[24px] border border-line bg-surface">
          {release.downloads.map((d) => (
            <li
              key={d.id}
              className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] lg:items-center lg:gap-8"
            >
              <div>
                <h4 className="text-body font-semibold text-ink">{d.label}</h4>
                <p className="mt-0.5 text-secondary text-ink-soft">{d.distros}</p>
              </div>
              <CopyCommand command={d.install} label={d.label} />
              <a
                href={d.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink px-5 text-body font-semibold text-ink hover:bg-ink hover:text-white"
                {...(d.fileName ? { download: d.fileName } : { target: "_blank", rel: "noreferrer" })}
              >
                <Download size={17} strokeWidth={2} aria-hidden />
                {d.fileName ? (
                  <>
                    Download<span className="sr-only"> {d.fileName}</span>
                    {d.sizeMb !== null && <span className="font-normal text-ink-soft">{d.sizeMb} MB</span>}
                  </>
                ) : (
                  <>
                    Release page<span className="sr-only"> on GitHub (opens in a new tab)</span>
                  </>
                )}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-3 text-secondary text-ink-soft sm:text-body">
          <p>
            <span className="font-semibold text-ink">Needs</span> {luma.requirements}
          </p>
          <p>
            ARM64 builds (.deb, AppImage and tarball), the checksums and older versions are on the{" "}
            <a href={release.url} target="_blank" rel="noreferrer" className={textLink}>
              release page<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {release.checksumsUrl && (
              <>
                . To check a file, compare it with{" "}
                <a href={release.checksumsUrl} className={textLink}>
                  SHA256SUMS
                </a>{" "}
                using <code className="font-mono text-secondary">sha256sum -c SHA256SUMS --ignore-missing</code>
              </>
            )}
            .
          </p>
        </div>
      </section>

      {/* Shortcuts: a short table; the full list lives in the repo. */}
      <section aria-labelledby="shortcuts-heading" className="pt-16 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className={eyebrow}>Keyboard</p>
            <h2 id="shortcuts-heading" className={`${h2} mt-3`}>
              Shortcuts worth learning.
            </h2>
            <p className={sectionLead}>
              Every shortcut can be changed in Settings.{" "}
              <a href={`${lumaRepo}/blob/main/docs/shortcuts.md`} target="_blank" rel="noreferrer" className={textLink}>
                See the full list<span className="sr-only"> on GitHub (opens in a new tab)</span>
              </a>
              .
            </p>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-line bg-surface">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Luma keyboard shortcuts</caption>
              <thead>
                <tr className="border-b border-line bg-wash">
                  <th scope="col" className="px-5 py-3 text-secondary font-semibold text-ink-soft sm:px-6">
                    Action
                  </th>
                  <th scope="col" className="px-5 py-3 text-secondary font-semibold text-ink-soft sm:px-6">
                    Keys
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {lumaShortcuts.map((s) => (
                  <tr key={s.action}>
                    <th scope="row" className="px-5 py-3 text-body font-normal text-ink sm:px-6">
                      {s.action}
                    </th>
                    <td className="px-5 py-3 sm:px-6">
                      <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                        {s.keys.map((k, i) => (
                          <span key={k.join("+")} className="inline-flex items-center gap-2">
                            {i > 0 && <span className="text-secondary text-ink-soft">{"range" in s ? "to" : "or"}</span>}
                            <Keys keys={k} />
                          </span>
                        ))}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ: native <details>, same as the home page. */}
      <section aria-labelledby="faq-heading" className="pt-16 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className={eyebrow}>FAQ</p>
            <h2 id="faq-heading" className={`${h2} mt-3`}>
              Before you install.
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {lumaFaq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5 text-lead font-semibold text-ink">
                  <span>{f.q}</span>
                  <Plus
                    size={22}
                    strokeWidth={1.75}
                    aria-hidden
                    className="shrink-0 transition-transform duration-150 ease-out group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action: the same download action as the hero. */}
      <section aria-labelledby="cta-heading" className={`on-night ${bleed} mt-16 bg-night px-5 py-12 text-white sm:px-14 sm:py-20 md:mt-24`}>
        <p className={eyebrowNight}>Try it</p>
        <h2 id="cta-heading" className="mt-4 max-w-2xl text-h2 font-semibold leading-[1.1] tracking-tight sm:text-h1">
          A file manager that stays out of your way.
        </h2>
        <p className="mt-4 max-w-xl text-lead leading-relaxed text-night-soft">
          Luma is free, and it&apos;s my own side project. Bug reports and ideas are welcome on GitHub.
        </p>
        <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
          <a href="#download" className={button.accent}>
            <Download size={18} strokeWidth={2} aria-hidden />
            Download for Linux
          </a>
          <a
            href={`${lumaRepo}/issues`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 font-semibold text-white underline decoration-white/50 decoration-2 underline-offset-4 hover:decoration-highlight sm:justify-start"
          >
            Report a bug or suggest an idea<span className="sr-only"> on GitHub (opens in a new tab)</span>
            <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden />
          </a>
        </div>
        <p className="mt-8 text-secondary text-night-soft">
          How it&apos;s built:{" "}
          <Link
            href="/projects/luma"
            className="font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-highlight"
          >
            Luma on my side projects page
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
