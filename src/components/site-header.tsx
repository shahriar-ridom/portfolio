import Link from "next/link";
import { Suspense } from "react";
import { MobileMenu } from "./mobile-menu";
import { NavLinks, NavLinksFallback } from "./nav-links";
import { profile } from "@/data/profile";
import { button, container } from "@/lib/ui";

/**
 * Full-width bar. From 768px the three links sit in the bar; below that they move into the Menu
 * disclosure, which also holds the contact button, so the bar keeps to one 64px row on a phone.
 */
export function SiteHeader() {
  return (
    <header className="relative border-b border-line bg-paper">
      <div className={`${container} flex min-h-16 items-center justify-between gap-4 py-2.5 md:min-h-20`}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap text-title font-semibold tracking-tight text-ink"
        >
          <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-ink font-mono text-secondary font-semibold text-highlight">
            SR
          </span>
          {profile.fullName}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          {/* usePathname is dynamic on routes with params (admin edit), so give it a static fallback. */}
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className={`${button.compact} hidden sm:inline-flex`}>
            Get in touch
          </Link>
          <MobileMenu>
            <div className="absolute inset-x-0 top-full z-40 border-b border-line bg-paper shadow-[0_12px_24px_-12px_rgba(21,24,29,0.06)]">
              <div className={`${container} pb-5 pt-3`}>
                <nav aria-label="Main">
                  <Suspense fallback={<NavLinksFallback variant="menu" />}>
                    <NavLinks variant="menu" />
                  </Suspense>
                </nav>
                <Link href="/contact" className={`${button.primary} mt-4 w-full sm:hidden`}>
                  Get in touch
                </Link>
              </div>
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
