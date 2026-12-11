/** Shared class strings so every button and link looks and behaves the same. */

const shape =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98]";
const base = `${shape} min-h-11 px-6 py-2.5 text-[1rem]`;

export const button = {
  primary: `${base} bg-ink text-white hover:bg-[#2c313a]`,
  secondary: `${base} border border-ink text-ink hover:bg-ink hover:text-white`,
  /** For use on the dark band. */
  light: `${base} bg-paper text-ink hover:bg-white`,
  /** Header call to action: a little smaller so it fits beside the name on a phone. */
  compact: `${shape} min-h-10 px-4 py-2 text-[0.95rem] sm:px-5 bg-ink text-white hover:bg-[#2c313a]`,
} as const;

export const textLink =
  "font-semibold text-ink underline decoration-line-strong decoration-2 underline-offset-4 transition-colors hover:decoration-ink";

export const eyebrow = "text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-soft";

export const h2 = "text-[2rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]";

export const sectionLead = "mt-4 max-w-2xl text-[1.125rem] leading-relaxed text-ink-soft";

export const navLinkClass =
  "inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.98rem] text-ink-soft transition-colors hover:bg-wash hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink";
