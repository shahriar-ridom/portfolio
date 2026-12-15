import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { container } from "@/lib/ui";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className={`${container} flex-1`}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
