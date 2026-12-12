import Link from "next/link";
import { logout } from "@/app/admin/actions";

const tabs = [
  { href: "/admin/case-studies", label: "Case studies" },
  { href: "/admin", label: "Side projects" },
] as const;

/** Tabs across the admin pages. `current` is the tab's href. */
export function AdminNav({ current }: { current: (typeof tabs)[number]["href"] }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
      <nav aria-label="Admin">
        <ul className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={t.href === current ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.98rem] text-ink-soft hover:bg-wash hover:text-ink aria-[current=page]:bg-ink aria-[current=page]:font-semibold aria-[current=page]:text-white"
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <form action={logout}>
        <button type="submit" className="inline-flex min-h-10 items-center text-[0.95rem] text-ink-soft underline decoration-line-strong underline-offset-4 hover:text-ink">
          Sign out
        </button>
      </form>
    </div>
  );
}
