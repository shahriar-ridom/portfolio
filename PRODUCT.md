# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Small web agencies (primary)** whose client sites have contact forms that stop delivering email, and who need the cause found, fixed, and recorded in a form they can pass to their client.
- **Online store owners and engineering teams** running Next.js or React stores (including headless Shopify front ends, especially home goods, clothing, and beauty stores in the US and Europe) who need WCAG 2.2 AA accessibility checks and code-level fixes.
- **Software evaluators, collaborators, and recruiters** exploring Shahriar Ridom's open-source and native Linux tools (such as Luma file manager and AI Image Detective) alongside his web engineering work.
- **Site owner (Shahriar Ridom)** managing case studies, screenshots, and side projects through the private `/admin` panel without editing code or redeploying.

## Product Purpose

Balance two equal goals, services and software, on one fast, accessible site:
1. Win service inquiries through honest write-ups, real test records, and a validated contact form. Contact form email repair for small web agencies leads (home page and `/services`). Accessibility checks and fixes for online stores come second, on their own page (`/services/accessibility`).
2. Showcase Shahriar Ridom's software engineering and open-source work as first-class products, including standalone showcases at `/luma` and `/ai`.

Success means qualified agency and store inquiries delivered reliably via email, verifiable public proof of accessibility and systems work, and low-friction content publishing via `/admin`.

## Positioning

- **Form repairs traced end to end.** A test message is followed through the live form, the mail service, the domain check, and the inbox, before and after the fix. The agency gets a one-page record, and the client is never contacted directly.
- **Code-level accessibility fixes, never overlays.** Issues are tested manually with a keyboard, the NVDA screen reader, and 400% zoom alongside axe, then fixed directly in the client's repository as reviewed pull requests.
- **Strict honesty.** No invented clients, prices, results, testimonials, reply-time promises, or legal/lawsuit guarantees. Factual claims carry their source, and case study status labels (`under review`, `merged`, `not merged`, `delivered`) drive what the site claims.
- **Systems-level software craft.** Outside client work, building native Linux tools in Rust and GTK4 keeps the engineering grounded in focus, input, memory, and speed.

## Operating Context

- Clients evaluate the site asynchronously by email and pull requests (owner based in Bangladesh, UTC+6).
- Visitors arrive via search, social shares, GitHub, LinkedIn, or direct links to `/services`, `/services/accessibility`, `/work/<slug>`, `/projects/<slug>`, `/luma`, and `/ai`.
- The `/admin` CMS uses signed session cookies, Postgres + Drizzle ORM, Cloudflare R2 for case study screenshots, and sanitized SVG doodle uploads.
- Contact and login endpoints are rate-limited; contact uses a honeypot and never pretends an email was sent if Resend is unconfigured.

## Capabilities and Constraints

- Existing Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript (strict), Tailwind CSS v4, PostgreSQL/Drizzle, Resend, and Cloudflare R2 codebase hosted on Vercel (`https://www.ridom.dev`).
- Keep `/luma` and `/ai` as standalone first-class showcase surfaces (`/ai` is a static app outside the Next.js router).
- Form repairs cover WordPress and custom-built sites, including Next.js and React. Closed builders such as Wix or Squarespace are ask-first.
- Accessibility service scope is Next.js and React stores only; do not add theme-based Shopify, WordPress, or Wix accessibility offers.
- Form repair prices are public and confirmed by the owner (27 December 2026): $90 for one site, $350 for five sites. They live in `src/data/email-repair.ts`.
- Accessibility pricing stays quote-based after inspecting a store. Do not invent other public prices, turnaround ranges, or client metrics.
- Never promise that every message will reach the main inbox.
- Keep preview deployments non-indexable (`isIndexable = process.env.VERCEL_ENV !== "preview"`).
- Content-Security-Policy and static asset budgets must continue to allow R2 images and minimal client JavaScript.

## Brand Commitments

- **Name:** Shahriar Ridom (`info@ridom.dev`, GitHub/LinkedIn: `shahriar-ridom`).
- **Voice:** Plain, direct, honest, second-person on service copy, no hype or fear-mongering.
- **Core rule:** Never fabricate clients, prices, results, testimonials, or lawsuit-protection claims.

## Evidence on Hand

- Real trace of this site's own contact form at `/work/ridom-dev-contact-form` (the owner's site, not a client's), with data in `src/data/email-repair.ts`.
- Microsoft's dates for ending saved-password sending, with their source, in `src/data/email-repair.ts`.
- Seeded accessibility case study: `src/db/seed/saleor-case-study.json` (Saleor's open-source Next.js storefront).
- Luma desktop app screenshots: `public/images/luma/` (640, 1240, 2480 WebP sets) plus live release metadata via `src/lib/luma-release.ts`.
- Service facts with external sources in `src/data/accessibility.ts` (CDC, UsableNet, Council of the EU).
- Live accessibility statement at `/accessibility` and source repository at `https://github.com/shahriar-ridom/portfolio`.
- **Absences not to fabricate:** No invented client testimonials, revenue/conversion lift metrics, public prices beyond the confirmed form repair prices, or compliance certificates.

## Product Principles

1. **Equal weight for services and software.** Both the services (form repairs first, accessibility second) and the engineering portfolio deserve clear entry points and calm, confident presentation.
2. **Proof over claims.** Show real code before-and-afters, report finding structures, and real product screenshots instead of stock imagery or marketing superlatives.
3. **Radical honesty.** Say clearly what was tested, what wasn't tested yet, what's under review vs merged, and what cannot be promised.
4. **Speed and accessibility as baseline.** Every page is itself evidence of engineering care: fast, keyboard-first, screen-reader tested, minimal JS.

## Accessibility & Inclusion

- Target standard: **WCAG 2.2 AA** across public pages and `/admin`.
- Tested manually with keyboard navigation, NVDA screen reader, and 400% zoom, alongside automated axe checks.
- Respect `prefers-reduced-motion`, high-contrast / `forced-colors` focus indicators, semantic landmarks, skip link, AA contrast on all text pairs, and honest inline form errors.
