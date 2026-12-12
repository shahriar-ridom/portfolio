// Loads the starter case studies into the database. Safe to run more than once:
// a case study whose slug already exists is left as it is, so edits made in the admin panel are kept.
//
//   npm run db:seed            (uses DATABASE_URL from .env.local)
//
// Run `npm run db:push` first so the case_studies table exists.
import { readFile } from "node:fs/promises";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Add it to .env.local (see .env.example).");
  process.exit(1);
}

const files = ["../src/db/seed/saleor-case-study.json"];
const sql = postgres(url, { prepare: false, max: 1 });

try {
  for (const file of files) {
    const c = JSON.parse(await readFile(new URL(file, import.meta.url), "utf8"));
    const rows = await sql`
      insert into case_studies (
        slug, title, summary, published, featured, sort_order, status, reviewer, published_at, status_date,
        project_name, project_description, project_url, stack, standard, scope,
        problem, method, not_changed, testing, not_tested, for_your_store,
        links, fixes, examples, images
      ) values (
        ${c.slug}, ${c.title}, ${c.summary}, ${c.published}, ${c.featured}, ${c.sortOrder}, ${c.status}, ${c.reviewer},
        ${c.publishedAt}, ${c.statusDate}, ${c.projectName}, ${c.projectDescription}, ${c.projectUrl}, ${c.stack},
        ${c.standard}, ${c.scope}, ${c.problem}, ${c.method}, ${c.notChanged}, ${c.testing}, ${c.notTested},
        ${c.forYourStore}, ${sql.json(c.links)}, ${sql.json(c.fixes)}, ${sql.json(c.examples)}, ${sql.json(c.images)}
      )
      on conflict (slug) do nothing
      returning id`;
    console.log(rows.length ? `Added "${c.title}".` : `Skipped "${c.title}": a case study with that slug already exists.`);
  }
} finally {
  await sql.end();
}
