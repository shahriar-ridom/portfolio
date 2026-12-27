import Link from "next/link";
import { profile, socials } from "@/data/profile";
import { container } from "@/lib/ui";

/** 44px rows on touch screens (a finger needs the room), tighter where a mouse is the pointer. */
const link = "inline-flex min-h-11 items-center text-ink-soft underline-offset-4 hover:text-ink hover:underline [@media(pointer:fine)]:min-h-8";
const heading = "font-mono text-meta font-semibold uppercase tracking-[0.12em] text-ink";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line md:mt-24">
      <div className={`${container} py-12`}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="text-title font-semibold text-ink">{profile.fullName}</p>
            <p className="mt-2 max-w-sm text-ink-soft">
              {profile.role}. Based in {profile.location}, working by email.
            </p>
          </div>
          <nav aria-label="Site">
            <h2 className={heading}>Site</h2>
            <ul className="mt-3">
              {[
                ["/services", "Contact form repairs"],
                ["/services/accessibility", "Accessibility for stores"],
                ["/work", "Case studies"],
                ["/about", "About"],
                ["/projects", "Side projects"],
                ["/ai", "AI Image Detective"],
                ["/luma", "Luma file manager"],
                ["/contact", "Contact"],
                ["/accessibility", "Accessibility statement"],
              ].map(([href, label]) => (
                <li key={href}>
                  {/* /ai is a static app outside the Next router, so it gets a plain link (full page load). */}
                  {href === "/ai" ? (
                    <a className={link} href={href}>
                      {label}
                    </a>
                  ) : (
                    <Link className={link} href={href}>
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Elsewhere">
            <h2 className={heading}>Elsewhere</h2>
            <ul className="mt-3">
              <li>
                <a className={`${link} break-all`} href={socials.email.href}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a className={link} href={socials.github.href} target="_blank" rel="noreferrer">
                  GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className={link} href={socials.linkedin.href} target="_blank" rel="noreferrer">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className={link} href={socials.source.href} target="_blank" rel="noreferrer">
                  This site&apos;s code<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 text-secondary text-ink-soft">© {profile.fullName}</p>
      </div>
    </footer>
  );
}
