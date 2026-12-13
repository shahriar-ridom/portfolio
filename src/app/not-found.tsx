import type { Metadata } from "next";
import Link from "next/link";
import { eyebrow } from "@/lib/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="pb-10 pt-20 md:pt-28">
      <p className={eyebrow}>Error 404</p>
      <h1 className="mt-3 text-[2.4rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[2.85rem]">
        That page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-[1.05rem] text-ink-soft">
        It may have moved or never existed. Try one of these instead.
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-ink">
        {[["/", "Home"], ["/services", "Services"], ["/work", "Case studies"], ["/about", "About"], ["/contact", "Contact"]].map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="inline-flex min-h-11 items-center font-semibold underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-ink">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
