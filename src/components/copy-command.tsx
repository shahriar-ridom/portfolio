"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * A shell command with a Copy button. The command stays selectable text, so it still works with no
 * JavaScript or no clipboard access; the button only saves a step. The result is announced politely.
 */
export function CopyCommand({ command, label }: { command: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setState("copied");
    } catch {
      setState("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <div className="flex min-w-0 items-stretch overflow-hidden rounded-xl border border-line bg-wash">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap px-3.5 py-2.5 font-mono text-secondary leading-6 text-ink">
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 border-l border-line px-3 text-secondary font-semibold text-ink hover:bg-surface"
      >
        {state === "copied" ? (
          <Check size={16} strokeWidth={2} aria-hidden className="text-pass" />
        ) : (
          <Copy size={16} strokeWidth={1.75} aria-hidden />
        )}
        <span className="sr-only sm:not-sr-only">{state === "copied" ? "Copied" : "Copy"}</span>
        <span className="sr-only"> the {label} install command</span>
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Command copied." : state === "failed" ? "Couldn't copy. Select the command instead." : ""}
      </span>
    </div>
  );
}
