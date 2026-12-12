"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { buttonGhost, errorText, field, hint, label } from "./styles";

export type RowField = {
  key: string;
  label: string;
  hint?: string;
  multiline?: boolean;
  code?: boolean;
  rows?: number;
  placeholder?: string;
  type?: string;
  half?: boolean;
};

type Row = Record<string, string>;

/**
 * A list of rows (fixes, examples, links) edited as real labelled fields. The rows travel to
 * the server as JSON in one hidden input named `name`. Errors arrive keyed "name.index.field".
 */
export function RowsEditor({
  name,
  legend,
  description,
  itemLabel,
  fields,
  initial,
  errors,
}: {
  name: string;
  legend: string;
  description?: string;
  itemLabel: string;
  fields: RowField[];
  initial: Row[];
  errors: Record<string, string>;
}) {
  const blank = () => Object.fromEntries(fields.map((f) => [f.key, ""])) as Row;
  const nextId = useRef(initial.length);
  const [rows, setRows] = useState(() => initial.map((r, i) => ({ id: i, values: r })));
  const listRef = useRef<HTMLOListElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const [announcement, setAnnouncement] = useState("");

  const focusRow = (index: number) =>
    requestAnimationFrame(() => listRef.current?.querySelectorAll<HTMLElement>("[data-row-first]")[index]?.focus());

  const update = (id: number, key: string, value: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, values: { ...r.values, [key]: value } } : r)));

  const add = () => {
    setRows((rs) => [...rs, { id: nextId.current++, values: blank() }]);
    setAnnouncement(`${itemLabel} ${rows.length + 1} added.`);
    focusRow(rows.length);
  };

  const remove = (index: number) => {
    setRows((rs) => rs.filter((_, i) => i !== index));
    setAnnouncement(`${itemLabel} ${index + 1} removed.`);
    if (rows.length > 1) focusRow(Math.max(0, index - 1));
    else requestAnimationFrame(() => addRef.current?.focus());
  };

  const move = (index: number, by: -1 | 1) => {
    const to = index + by;
    if (to < 0 || to >= rows.length) return;
    setRows((rs) => {
      const next = [...rs];
      [next[index], next[to]] = [next[to], next[index]];
      return next;
    });
    setAnnouncement(`${itemLabel} moved to position ${to + 1}.`);
  };

  const groupError = errors[name];

  return (
    <fieldset className="rounded-2xl border border-line p-5 sm:p-6">
      <legend className="px-2 text-[1.1rem] font-semibold text-ink">{legend}</legend>
      {description && <p className={`${hint} mt-0`}>{description}</p>}
      <input type="hidden" name={name} value={JSON.stringify(rows.map((r) => r.values))} />
      <p className="sr-only" role="status">
        {announcement}
      </p>

      <ol ref={listRef} className="mt-4 space-y-5">
        {rows.map((row, index) => (
          <li key={row.id} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[0.98rem] font-semibold text-ink">
                {itemLabel} {index + 1}
              </h3>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  className="grid size-10 place-items-center rounded-full text-ink-soft hover:bg-wash hover:text-ink disabled:opacity-40"
                >
                  <ArrowUp size={17} aria-hidden />
                  <span className="sr-only">
                    Move {itemLabel.toLowerCase()} {index + 1} up
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === rows.length - 1}
                  className="grid size-10 place-items-center rounded-full text-ink-soft hover:bg-wash hover:text-ink disabled:opacity-40"
                >
                  <ArrowDown size={17} aria-hidden />
                  <span className="sr-only">
                    Move {itemLabel.toLowerCase()} {index + 1} down
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="grid size-10 place-items-center rounded-full text-fail hover:bg-fail-wash"
                >
                  <Trash2 size={17} aria-hidden />
                  <span className="sr-only">
                    Remove {itemLabel.toLowerCase()} {index + 1}
                  </span>
                </button>
              </div>
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {fields.map((f, fi) => {
                const id = `${name}-${row.id}-${f.key}`;
                const err = errors[`${name}.${index}.${f.key}`];
                const describedBy = [f.hint && `${id}-hint`, err && `${id}-error`].filter(Boolean).join(" ") || undefined;
                const common = {
                  id,
                  value: row.values[f.key] ?? "",
                  placeholder: f.placeholder,
                  "aria-invalid": err ? true : undefined,
                  "aria-describedby": describedBy,
                  "data-row-first": fi === 0 ? "" : undefined,
                  className: `${field} ${f.code ? "font-mono text-[0.85rem]" : ""}`,
                };
                return (
                  <div key={f.key} className={f.half ? "" : "sm:col-span-2"}>
                    <label htmlFor={id} className={label}>
                      {f.label}
                    </label>
                    {f.multiline || f.code ? (
                      <textarea
                        {...common}
                        rows={f.rows ?? 3}
                        spellCheck={f.code ? false : undefined}
                        onChange={(e) => update(row.id, f.key, e.target.value)}
                      />
                    ) : (
                      <input {...common} type={f.type ?? "text"} onChange={(e) => update(row.id, f.key, e.target.value)} />
                    )}
                    {f.hint && (
                      <p id={`${id}-hint`} className={hint}>
                        {f.hint}
                      </p>
                    )}
                    {err && (
                      <p id={`${id}-error`} className={errorText}>
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      {groupError && <p className={errorText}>{groupError}</p>}
      <button ref={addRef} type="button" onClick={add} className={`${buttonGhost} mt-4 inline-flex items-center gap-2`}>
        <Plus size={16} aria-hidden /> Add {itemLabel.toLowerCase()}
      </button>
    </fieldset>
  );
}
