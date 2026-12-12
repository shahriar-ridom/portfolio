import Link from "next/link";
import { profile, socials } from "@/data/profile";

const link = "inline-flex min-h-8 items-center text-ink-soft underline-offset-4 hover:text-ink hover:underline";
const heading = "font-mono text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line py-12 text-[0.98rem]">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-[1.15rem] font-semibold text-ink">{profile.fullName}</p>
          <p className="mt-2 max-w-sm text-ink-soft">
            {profile.role}. Based in {profile.location}, working by email and pull requests.
          </p>
        </div>
        <nav aria-label="Site">
          <h2 className={heading}>Site</h2>
          <ul className="mt-3 space-y-1">
            {[
              ["/services", "Services"],
              ["/work", "Case studies"],
              ["/about", "About"],
              ["/projects", "Side projects"],
              ["/contact", "Contact"],
              ["/accessibility", "Accessibility statement"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link className={link} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Elsewhere">
          <h2 className={heading}>Elsewhere</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a className={link} href={socials.email.href}>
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
      <p className="mt-10 text-[0.9rem] text-ink-soft">© {profile.fullName}</p>
    </footer>
  );
}
