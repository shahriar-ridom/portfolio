"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/profile";
import { navLinkClass } from "@/lib/ui";

/** Only client piece of the header: it needs the pathname to mark the current page. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex flex-wrap gap-x-1 gap-y-1">
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-current={link.href === pathname || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
            className={navLinkClass}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
