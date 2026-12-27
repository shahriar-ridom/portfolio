# Shahriar Ridom's Portfolio

A personal website where I offer two services, contact form email repairs for small web agencies and accessibility fixes for Next.js and React online stores. It also shows the software I build and lets people get in touch.

It is a clean, light, editorial site built to show the work: a real test message followed to the inbox and real text examples instead of stock images. It is fast, works well with a keyboard and screen readers, and is easy for me to update without touching code.

## What is this site?

Visitors can:

- **Home (`/`)**: the contact form repair service: a lost message beside a delivered one, where form email gets lost, Microsoft's dates, what a repair includes, case studies, and a short pointer to the accessibility service.
- **Services (`/services`)**: form repairs in full: what's included, prices (`/services#offer`), the process, a real repair record and an FAQ.
- **Accessibility (`/services/accessibility`)**: the check, and the check and fix, for online stores.
- **Case studies (`/work`)**: this site's own form (`/work/ridom-dev-contact-form`, a page in the code) and the case studies written in the admin panel.
- **Projects (`/projects`)**: browse everything I've built. Each project also has its own page (`/projects/<name>`) with a description, the tech used, its status, and links to the source code and live demo.
- **About (`/about`)**: read how I work, what I'm interested in, and the tools I use.
- **Contact (`/contact`)**: send me a message about a form or a store through a form that is delivered straight to my inbox.
- **Accessibility statement (`/accessibility`)**: the standard this site aims for, how it's tested and how to report a problem.

I also have a private **admin panel (`/admin`)**. After I sign in with a password, I can add, edit, reorder and delete projects from the browser. I can also pick or upload a small doodle for each one. No code change or redeploy is needed.

## Why does it exist?

- **A home for my work.** One place that shows what I build: native Linux apps in Rust and GTK4, systems tools, and web projects.
- **A way to be found and contacted.** Recruiters, collaborators and curious people can see my work and reach me.
- **A project in itself.** I built the site with the same care I'd put into any product: performance, accessibility, SEO and security.

## Technology

| Area | What I used |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router, Turbopack, Cache Components) |
| UI | React 19 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL (works with Neon, Supabase or any Postgres) |
| Database toolkit | [Drizzle ORM](https://orm.drizzle.team) and drizzle-kit |
| Email | [Resend](https://resend.com) HTTP API |
| Icons | `lucide-react` plus two custom outline icons |
| Font | Source Sans 3, self-hosted |
| Hosting | Built for [Vercel](https://vercel.com), but runs anywhere Node.js does |

### Highlights

- **Fast.** Public pages are prerendered and served from Vercel's CDN, CSS ships as one cached file, illustrations are inline SVG (the only raster images are the Luma screenshots on `/luma`, served as sized WebP files), and there is very little client-side JavaScript.
- **Accessible.** It has a skip link, visible focus outlines, proper landmarks, AA contrast, labelled form fields, and it respects "reduce motion".
- **SEO-ready.** It has page titles and descriptions, canonical URLs, a sitemap, `robots.txt`, generated social share images, and structured data (JSON-LD).
- **Safe.** Contact and login are rate-limited, and the contact form has a honeypot to catch bots. Admin sessions are signed cookies, and uploaded SVG doodles are sanitized. The server refuses to start in production with a broken config.
- **Honest contact form.** It validates in the browser and again on the server. If email isn't configured, it says the message wasn't sent. It never pretends it was.

## Run it yourself

You need Node.js 20 or newer and a Postgres database.

```bash
# 1. Install dependencies
npm install

# 2. Create your settings file
cp .env.example .env.local
# then fill in the values (see the table below)

# 3. Create the database tables, then load the first case study
npm run db:push
npm run db:seed

# 4. Start the dev server at http://localhost:3000
npm run dev
```

Then open `/admin`, sign in, and write case studies or add side projects.

### Settings (`.env.local`)

| Variable | Required? | What it does |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Postgres connection string |
| `ADMIN_PASSWORD` | For admin | Password for `/admin` (12+ characters recommended) |
| `SESSION_SECRET` | For admin | Long random string, 32+ characters. Generate one with `openssl rand -base64 48` |
| `NEXT_PUBLIC_SITE_URL` | In production | Your public URL, used for canonical links, the sitemap and structured data |
| `RESEND_API_KEY` | For contact form | Your Resend API key |
| `CONTACT_FROM_EMAIL` | For contact form | Verified sender, e.g. `Portfolio <contact@your-domain.com>` |
| `CONTACT_TO_EMAIL` | Optional | Where messages go. Defaults to the email in `src/data/profile.ts` |
| `R2_ACCOUNT_ID` | For image uploads | Your Cloudflare account ID |
| `R2_ACCESS_KEY_ID` | For image uploads | Access key ID of an R2 API token |
| `R2_SECRET_ACCESS_KEY` | For image uploads | Secret access key of that token |
| `R2_BUCKET` | For image uploads | The bucket name |
| `R2_PUBLIC_URL` | For image uploads | The bucket's public URL, e.g. `https://pub-xxxx.r2.dev`, with no trailing slash |

### Case study images (Cloudflare R2)

Case study screenshots are uploaded from the admin panel to a Cloudflare R2 bucket. Without the five `R2_*` settings, everything else works and uploads are switched off.

1. In the Cloudflare dashboard, open **R2 Object Storage** and create a bucket.
2. In the bucket's **Settings**, turn on public access: either the `r2.dev` URL or, better for production, a custom domain such as `images.your-domain.com`. That address is `R2_PUBLIC_URL`.
3. Back in R2, open **Manage API tokens** and create a token with **Object Read & Write**, limited to that one bucket. Copy the access key ID and secret into `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY`. Your account ID is shown on the R2 overview page.
4. Set the same five values in Vercel (Settings → Environment Variables) and redeploy. The site's Content Security Policy allows images from `R2_PUBLIC_URL` automatically.

Uploads accept PNG, JPEG and WebP up to 4 MB. Each one needs alt text before the case study can be saved.

### Useful commands

```bash
npm run dev         # development server
npm run build       # production build
npm start           # serve the production build
npm run lint        # check code style
npx tsc --noEmit    # type check
npm run db:push     # sync the database schema
npm run db:seed     # add the Saleor case study (skips it if it's already there)
npm test            # run the tests
```

## Making it yours

- **Personal info** (name, email, bio, social links, About page text): edit `src/data/profile.ts`.
- **Case studies**: write them in the admin panel at `/admin/case-studies`. Drafts stay hidden until you publish, and Preview shows the page exactly as it will look. The status (under review, merged, not merged, delivered) drives every label, so the site never claims more than it should.
- **Side projects**: also in the admin panel. They show on the About page and at `/projects`.
- **Contact form repairs** (prices, dates, process, FAQ, the write-up's record): edit `src/data/email-repair.ts`. Microsoft's dates carry their source, so check it again before you change them.
- **Accessibility service** (offers, process, FAQ, facts and their sources): edit `src/data/accessibility.ts`. Keep every claim true.
- **Look and feel** (colours, spacing, fonts): the design tokens are in `src/app/globals.css`. Every text colour pair is at least 4.5:1 against its background; re-check contrast if you change one. Shared button and link styles live in `src/lib/ui.ts`.

## Project layout

```
src/
  app/            Pages and routes (home, services, case studies, about, contact, admin)
  components/     UI pieces (header, footer, hero, project rows, forms, admin tools)
  components/illustrations/   Hand-drawn SVG art
  data/           Personal info and About text, and the copy for each service
  db/             Database connection, schema and queries
  lib/            Auth, rate limiting, validation, SEO, doodle handling
```

## Contact

- Email: [info@ridom.dev](mailto:info@ridom.dev)
- GitHub: [shahriar-ridom](https://github.com/shahriar-ridom)
- LinkedIn: [shahriar-ridom](https://www.linkedin.com/in/shahriar-ridom)
