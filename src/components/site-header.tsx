import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "./nav-links";
import { navLinks, profile } from "@/data/profile";
import { button, navLinkClass } from "@/lib/ui";

export function SiteHeader() {
  return (
    <header className="grid grid-cols-[1fr_auto] items-center gap-y-4 pt-6 sm:pt-8 lg:grid-cols-[1fr_auto_1fr]">
      <Link
        href="/"
        className="col-start-1 row-start-1 justify-self-start whitespace-nowrap text-[1.3rem] font-semibold tracking-tight text-ink sm:text-[1.45rem]"
      >
        {profile.fullName}
      </Link>

      <nav
        aria-label="Main"
        className="col-span-2 row-start-2 -mx-1 border-t border-line pt-3 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:mx-0 lg:border-0 lg:pt-0"
      >
        {/* usePathname is dynamic on routes with params (admin edit), so give it a static fallback. */}
        <Suspense
          fallback={
            <ul className="flex flex-wrap gap-x-1 gap-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={navLinkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          }
        >
          <NavLinks />
        </Suspense>
      </nav>

      <Link
        href="/contact"
        className={`${button.primary} col-start-2 row-start-1 min-h-10 justify-self-end px-5 py-2 text-[0.95rem] lg:col-start-3`}
      >
        Get in touch
      </Link>
    </header>
  );
}
