import { Check, X } from "lucide-react";
import type { TraceStop } from "@/data/email-repair";

const node = {
  ok: "bg-pass text-white",
  stop: "bg-fail text-white",
  missed: "border-2 border-dashed border-control bg-surface",
} as const;

const spoken = { ok: "Passed: ", stop: "Stopped here: ", missed: "Not reached: " } as const;

/**
 * One message followed from the form to the inbox: a column on phones, a row from 1024px.
 * Icons, dashes and words carry the result, so it never depends on red and green.
 */
export function MessageTrace({
  stops,
  label,
  compact = false,
}: {
  stops: readonly TraceStop[];
  label: string;
  /** Smaller details and a wider mail service column from 1024px, so the home page hero fits a laptop screen. */
  compact?: boolean;
}) {
  return (
    <ol aria-label={label} className={`grid ${compact ? "lg:grid-cols-[1.25fr_1.35fr_1fr_1fr]" : "lg:grid-cols-4"}`}>
      {stops.map((stop, i) => (
        <li key={stop.name} className="relative grid grid-cols-[1.75rem_1fr] gap-x-4 pb-6 last:pb-0 lg:block lg:pb-0 lg:pr-8 lg:last:pr-0">
          {i < stops.length - 1 && (
            <span
              aria-hidden
              style={{ ["--i" as string]: i }}
              className={`trace-line absolute bottom-0 left-[calc(0.875rem-1px)] top-7 border-l-2 lg:bottom-auto lg:left-7 lg:right-0 lg:top-[calc(0.875rem-1px)] lg:border-l-0 lg:border-t-2 ${
                stop.state === "ok" ? "border-pass" : "border-dashed border-control"
              }`}
            />
          )}
          <span aria-hidden className={`relative grid size-7 place-items-center rounded-full ${node[stop.state]}`}>
            {stop.state === "ok" && <Check size={16} strokeWidth={3} />}
            {stop.state === "stop" && <X size={16} strokeWidth={3} />}
          </span>
          <div className="min-w-0 lg:mt-2">
            <p className={`flex flex-wrap items-baseline gap-x-2 font-semibold ${stop.state === "missed" ? "text-ink-soft" : "text-ink"}`}>
              <span>
                <span className="sr-only">{spoken[stop.state]}</span>
                {stop.name}
              </span>
              {stop.at && (
                <time dateTime={stop.at.iso} className="text-secondary font-normal tabular-nums text-ink-soft">
                  {stop.at.label}
                </time>
              )}
            </p>
            <p className={`mt-0.5 text-body ${compact ? "lg:text-secondary" : ""} [overflow-wrap:anywhere] ${stop.state === "stop" ? "text-fail" : "text-ink-soft"}`}>{stop.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
