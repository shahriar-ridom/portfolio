"use client";

import { deleteProject } from "@/app/admin/actions";
import { deleteCaseStudy } from "@/app/admin/case-study-actions";

const actions = { project: deleteProject, caseStudy: deleteCaseStudy } as const;

export function DeleteButton({ id, name, kind = "project" }: { id: number; name: string; kind?: keyof typeof actions }) {
  return (
    <form
      action={actions[kind]}
      onSubmit={(e) => {
        if (!confirm(`Delete "${name}"? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="inline-flex min-h-10 items-center text-fail underline decoration-fail/30 underline-offset-4 hover:decoration-fail">
        Delete<span className="sr-only"> {name}</span>
      </button>
    </form>
  );
}
