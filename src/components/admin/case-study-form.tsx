"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { saveCaseStudy } from "@/app/admin/case-study-actions";
import { caseStudyStatusOptions, type CaseStudyInput } from "@/lib/case-study-types";
import type { CaseStudyFormState } from "@/lib/case-study-form";
import { ImagesEditor } from "./images-editor";
import { RowsEditor, type RowField } from "./rows-editor";
import { buttonGhost, buttonPrimary, errorText, field, hint, label } from "./styles";

const textHelp = "Leave a blank line between paragraphs. Start a line with “- ” to make a list.";

const fixFields: RowField[] = [
  { key: "title", label: "Problem", placeholder: "Checkout errors weren't linked to their fields" },
  { key: "rule", label: "WCAG rule", hint: "Number first: 1.4.3 Contrast (Minimum) (Level AA)", half: true },
  { key: "who", label: "Who it affects", half: true },
  { key: "fix", label: "Fix", multiline: true, rows: 2 },
];

const exampleFields: RowField[] = [
  { key: "title", label: "Title", placeholder: "Checkout errors were shown in red only" },
  { key: "where", label: "Where", half: true, placeholder: "Checkout, address form" },
  { key: "rule", label: "WCAG rule", half: true, placeholder: "3.3.1 Error Identification (Level A)" },
  { key: "who", label: "Who it affects", multiline: true, rows: 2 },
  { key: "before", label: "Code before", code: true, rows: 6, half: true },
  { key: "after", label: "Code after", code: true, rows: 6, half: true },
  { key: "language", label: "Code language", half: true, placeholder: "tsx", hint: "For screen readers and styling. tsx, css, html…" },
  { key: "result", label: "What changed for shoppers", multiline: true, rows: 2 },
];

const linkFields: RowField[] = [
  { key: "label", label: "Link text", half: true, placeholder: "The pull request on GitHub (#1284)" },
  { key: "href", label: "Address", half: true, type: "url", placeholder: "https://github.com/…" },
];

export function CaseStudyForm({
  id,
  initial,
  uploadsEnabled,
}: {
  id?: number;
  initial: CaseStudyInput;
  uploadsEnabled: boolean;
}) {
  const [state, action, pending] = useActionState<CaseStudyFormState, FormData>(saveCaseStudy, {});
  const v = state.values ?? initial;
  const e = state.errors ?? {};
  const formRef = useRef<HTMLFormElement>(null);
  const errorCount = Object.keys(e).length;

  const describe = (name: string, withHint: boolean) =>
    [withHint && `${name}-hint`, e[name] && `${name}-error`].filter(Boolean).join(" ") || undefined;

  const Field = ({
    name,
    title,
    help,
    multiline,
    rows = 4,
    type = "text",
    placeholder,
    value,
  }: {
    name: keyof CaseStudyInput;
    title: string;
    help?: string;
    multiline?: boolean;
    rows?: number;
    type?: string;
    placeholder?: string;
    value?: string;
  }) => {
    const props = {
      id: name,
      name,
      defaultValue: value ?? String(v[name] ?? ""),
      placeholder,
      "aria-invalid": e[name] ? true : undefined,
      "aria-describedby": describe(name, Boolean(help)),
      className: field,
    };
    return (
      <div>
        <label htmlFor={name} className={label}>
          {title}
        </label>
        {multiline ? <textarea {...props} rows={rows} /> : <input {...props} type={type} />}
        {help && (
          <p id={`${name}-hint`} className={hint}>
            {help}
          </p>
        )}
        {e[name] && (
          <p id={`${name}-error`} className={errorText}>
            {e[name]}
          </p>
        )}
      </div>
    );
  };

  const section = "grid gap-5 rounded-2xl border border-line p-5 sm:p-6";
  const legend = "px-2 text-[1.1rem] font-semibold text-ink";

  return (
    <form ref={formRef} action={action} key={state.values ? `server-${errorCount}` : "initial"} className="grid max-w-3xl gap-8">
      {id !== undefined && <input type="hidden" name="id" value={id} />}

      {state.message && (
        <div role="alert" className="rounded-2xl border-2 border-fail bg-fail-wash p-4 text-fail">
          <p className="font-semibold">{state.message}</p>
          {errorCount > 0 && <p className="mt-1 text-[0.95rem]">{errorCount === 1 ? "1 field needs" : `${errorCount} fields need`} attention.</p>}
        </div>
      )}

      <fieldset className={section}>
        <legend className={legend}>Overview</legend>
        {Field({ name: "title", title: "Title", placeholder: "WCAG 2.2 fixes for Saleor's open-source Next.js store" })}
        {Field({ name: "slug", title: "Slug", help: "The page address: /work/your-slug. Leave empty to make it from the title." })}
        {Field({ name: "summary", title: "Summary", multiline: true, rows: 3, help: "One or two sentences. Shown in lists and search results." })}
      </fieldset>

      <fieldset className={section}>
        <legend className={legend}>Publishing</legend>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <label className="flex min-h-10 items-center gap-3 text-[0.98rem] text-ink">
            <input type="checkbox" name="published" defaultChecked={v.published} className="size-5 accent-[#15181d]" />
            Published (drafts are only visible here)
          </label>
          <label className="flex min-h-10 items-center gap-3 text-[0.98rem] text-ink">
            <input type="checkbox" name="featured" defaultChecked={v.featured} className="size-5 accent-[#15181d]" />
            Feature on the home page
          </label>
        </div>
        {e.fixes && !e.fixes.startsWith("Up to") && <p className={errorText}>{e.fixes}</p>}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="status" className={label}>
              Status
            </label>
            <select id="status" name="status" defaultValue={v.status} aria-describedby="status-hint" className={field}>
              {caseStudyStatusOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <p id="status-hint" className={hint}>
              Every label on the site follows this. Change it when the maintainers merge or close the work.
            </p>
          </div>
          {Field({ name: "reviewer", title: "Reviewed by, or delivered to", help: "Saleor, or a client's name if they agreed to be named." })}
          {Field({ name: "publishedAt", title: "Published on", type: "date" })}
          {Field({ name: "statusDate", title: "Status changed on", type: "date" })}
          {Field({ name: "sortOrder", title: "Sort order", type: "number", help: "Lower numbers come first." })}
        </div>
      </fieldset>

      <fieldset className={section}>
        <legend className={legend}>The store</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          {Field({ name: "projectName", title: "Store or project name" })}
          {Field({ name: "projectUrl", title: "Its address (optional)", type: "url", placeholder: "https://…" })}
        </div>
        {Field({ name: "projectDescription", title: "What it is", multiline: true, rows: 2 })}
        {Field({ name: "stack", title: "Built with", value: v.stack.join(", "), help: "Comma separated: Next.js 16, TypeScript, Tailwind CSS" })}
        <div className="grid gap-5 sm:grid-cols-2">
          {Field({ name: "standard", title: "Standard" })}
          {Field({ name: "scope", title: "Pages checked", placeholder: "Home, product, cart and checkout" })}
        </div>
      </fieldset>

      <fieldset className={section}>
        <legend className={legend}>The story</legend>
        {Field({ name: "problem", title: "The problem", multiline: true, rows: 5, help: textHelp })}
        {Field({ name: "method", title: "How you checked it", multiline: true, rows: 5, help: textHelp })}
      </fieldset>

      <RowsEditor
        name="fixes"
        legend="Fixes"
        description="Most serious first. Each one needs its WCAG rule."
        itemLabel="Fix"
        fields={fixFields}
        initial={v.fixes}
        errors={e}
      />

      <RowsEditor
        name="examples"
        legend="Before and after code"
        description="Two or three of the fixes, shortened to the lines that changed."
        itemLabel="Example"
        fields={exampleFields}
        initial={v.examples}
        errors={e}
      />

      <ImagesEditor
        initial={v.images}
        errors={e}
        enabled={uploadsEnabled}
        slug={() => String(new FormData(formRef.current ?? undefined).get("slug") || new FormData(formRef.current ?? undefined).get("title") || "")}
      />

      <fieldset className={section}>
        <legend className={legend}>Honesty</legend>
        {Field({ name: "notChanged", title: "What you didn't change, and why", multiline: true, rows: 5, help: textHelp })}
        {Field({ name: "testing", title: "How it was tested", multiline: true, rows: 4, help: textHelp })}
        {Field({ name: "notTested", title: "Not tested yet", multiline: true, rows: 3, help: "Say plainly what wasn't tested, such as screen readers." })}
        {Field({ name: "forYourStore", title: "What this means for a store owner", multiline: true, rows: 3 })}
      </fieldset>

      <RowsEditor
        name="links"
        legend="Links to the work"
        description="Pull requests, branches or the live store, so people can check the work."
        itemLabel="Link"
        fields={linkFields}
        initial={v.links}
        errors={e}
      />

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className={buttonPrimary}>
          {pending ? "Saving…" : id === undefined ? "Add case study" : "Save changes"}
        </button>
        <Link href="/admin/case-studies" className={buttonGhost}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
