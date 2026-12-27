import Link from "next/link";
import { profile, socials } from "@/data/profile";
import { bleed, button } from "@/lib/ui";

const copy = {
  email: {
    heading: "Which form stopped sending?",
    body: "Send the page address and what’s going wrong. I’ll reply with questions, or with the price and a date. Please leave passwords out.",
    action: "Tell me about the form",
  },
  accessibility: {
    heading: "Tell me about your store",
    body: "Send the address and what it’s built with. I’ll reply with questions or a fixed quote, and nothing starts until you say yes.",
    action: "Get in touch",
  },
} as const;

export function CtaBand({ headingId = "cta-heading", service = "email" }: { headingId?: string; service?: keyof typeof copy }) {
  const { heading, body, action } = copy[service];
  return (
    <section aria-labelledby={headingId} className={`on-night ${bleed} mt-8 bg-night px-5 py-12 text-white sm:px-10 sm:py-16`}>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-12">
        <h2 id={headingId} className="text-h2 font-semibold sm:text-h1">
          {heading}
        </h2>
        <div>
          <p className="max-w-xl text-lead leading-relaxed text-night-soft">{body}</p>
          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
            <Link href="/contact" className={button.accent}>
              {action}
            </Link>
            <a
              href={socials.email.href}
              className="inline-flex min-h-11 items-center justify-center font-semibold text-white underline decoration-white/50 decoration-2 underline-offset-4 hover:decoration-white sm:justify-start"
            >
              Or email {profile.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
