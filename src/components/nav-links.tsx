"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/profile";
import { menuLinkClass, navLinkClass } from "@/lib/ui";

const lists = {
  bar: "flex flex-wrap gap-x-1 gap-y-1",
  menu: "grid gap-1",
} as const;

/** Only client piece of the header: it needs the pathname to mark the current page. */
export function NavLinks({ variant = "bar" }: { variant?: "bar" | "menu" }) {
  const pathname = usePathname();
  return (
    <ul className={lists[variant]}>
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={link.href === pathname || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
            className={variant === "menu" ? menuLinkClass : navLinkClass}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Server fallback with the same markup, minus the current-page mark. */
export function NavLinksFallback({ variant = "bar" }: { variant?: "bar" | "menu" }) {
  return (
    <ul className={lists[variant]}>
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={variant === "menu" ? menuLinkClass : navLinkClass}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
