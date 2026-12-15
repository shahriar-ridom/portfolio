import { CircleAlert, CircleCheck } from "lucide-react";

export type Finding = {
  title: string;
  impact: string;
  where: string;
  rule: string;
  who: string;
  diff: { kind: "del" | "add" | "same"; text: string }[];
  status: string;
};

/** The cart button with no name is one of the most common barriers on store headers. */
export const cartFinding: Finding = {
  title: "The cart button has no name",
  impact: "Blocks checkout",
  where: "Every page, site header",
  rule: "WCAG 4.1.2 Name, Role, Value (Level A)",
  who: "Screen reader users hear only “button” and can't find their cart.",
  // Short lines on purpose: the card has to read on a 375px phone without scrolling sideways.
  diff: [
    { kind: "same", text: "<button" },
    { kind: "same", text: "  onClick={openCart}" },
    { kind: "add", text: "  aria-label={`Cart, ${n} items`}" },
    { kind: "same", text: ">" },
    { kind: "del", text: "  <CartIcon />" },
    { kind: "add", text: "  <CartIcon aria-hidden />" },
    { kind: "same", text: "</button>" },
  ],
  status: "Fixed in a pull request and retested with NVDA",
};

export const errorFinding: Finding = {
  title: "Checkout errors are shown in red only",
  impact: "Blocks checkout",
  where: "Checkout, shipping address form",
  rule: "WCAG 3.3.1 Error Identification (Level A)",
  who: "Customers who can't see red, or use a screen reader, don't learn which field is wrong.",
  diff: [
    { kind: "del", text: '<input className={err ? "border-red" : ""} />' },
    { kind: "add", text: "<input aria-invalid={!!err} aria-describedby=\"zip-error\" />" },
    { kind: "add", text: '{err && <p id="zip-error">{err}</p>}' },
  ],
  status: "Fixed in a pull request and retested with the keyboard and NVDA",
};

const sign = { del: "−", add: "+", same: " " } as const;
const spoken = { del: "Removed: ", add: "Added: ", same: "" } as const;
const row = {
  del: "bg-fail-wash text-fail",
  add: "bg-pass-wash text-pass",
  same: "text-ink-soft",
} as const;

/**
 * One finding as it appears in a report. Real text, not a picture, so it reads well with a
 * screen reader and zoom. Always shown with a caption that says it is an example.
 */
export function FindingCard({
  finding,
  caption,
  className = "",
  onNight = false,
}: {
  finding: Finding;
  caption: string;
  className?: string;
  /** Set when the card sits on the dark band, where the phone caption falls outside the white frame. */
  onNight?: boolean;
}) {
  return (
    <figure
      className={`min-w-0 sm:rounded-[28px] sm:border sm:border-line sm:bg-surface sm:p-2 sm:shadow-[0_1px_3px_rgba(21,24,29,0.06)] ${className}`}
    >
      {/* On phones the outer frame goes, so the code lines get the width instead of a second border. */}
      <div className="rounded-[20px] border border-line bg-surface p-4 sm:rounded-[22px] sm:p-6">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-fail-wash px-3 py-1 text-secondary font-semibold text-fail">
          <CircleAlert size={15} strokeWidth={2} aria-hidden />
          {finding.impact}
        </p>
        <p className="mt-3 text-title font-semibold leading-snug tracking-tight text-ink">{finding.title}</p>
        <dl className="mt-4 grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-2 text-secondary sm:grid-cols-[7.5rem_1fr] sm:gap-x-4 sm:text-body">
          <dt className="font-semibold text-ink">Where</dt>
          <dd className="text-ink-soft">{finding.where}</dd>
          <dt className="font-semibold text-ink">Rule</dt>
          <dd className="text-ink-soft">{finding.rule}</dd>
          <dt className="font-semibold text-ink">Who it affects</dt>
          <dd className="text-ink-soft">{finding.who}</dd>
        </dl>
        <p className="mt-5 text-body font-semibold text-ink">The fix</p>
        <pre className="mt-2 overflow-hidden rounded-2xl border border-line bg-paper py-2 font-mono text-meta leading-relaxed sm:text-secondary">
          <code>
            {finding.diff.map((line, i) => (
              <span key={i} className={`flex gap-2 whitespace-pre-wrap px-3 [overflow-wrap:anywhere] sm:gap-3 sm:px-4 ${row[line.kind]}`}>
                <span aria-hidden className="w-3 shrink-0 select-none">
                  {sign[line.kind]}
                </span>
                <span>
                  <span className="sr-only">{spoken[line.kind]}</span>
                  {line.text}
                </span>
              </span>
            ))}
          </code>
        </pre>
        <p className="mt-4 flex items-start gap-2 text-body font-semibold text-pass">
          <CircleCheck size={18} strokeWidth={2} aria-hidden className="mt-0.5 shrink-0" />
          {finding.status}
        </p>
      </div>
      <figcaption className={`px-1 pt-3 text-secondary sm:px-4 sm:pb-2 sm:text-ink-soft ${onNight ? "text-night-soft" : "text-ink-soft"}`}>{caption}</figcaption>
    </figure>
  );
}
