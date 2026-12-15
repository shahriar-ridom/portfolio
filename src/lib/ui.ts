/** Shared class strings so every button and link looks and behaves the same. */

/**
 * The page column. Header and footer bars span the window; only their content and the page body
 * are capped at the wide viewport token (1280px). 20px gutters on phones, more from 640px up.
 */
export const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

/**
 * Dark bands and other edge-to-edge panels: on phones they run to the screen edge (no second inset
 * eating the text column), and from 640px up they sit inside the column as rounded panels.
 */
export const bleed = "-mx-5 rounded-none sm:mx-0 sm:rounded-[32px]";

/** Vertical rhythm for home and service sections: tighter on phones, roomier on desktop. */
export const sectionY = "py-14 md:py-24";

const shape =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-transform duration-150 ease-out active:scale-[0.98]";
const base = `${shape} min-h-11 px-6 py-2.5 text-body`;

export const button = {
  primary: `${base} bg-ink text-white hover:bg-[#2c313a]`,
  secondary: `${base} border border-ink text-ink hover:bg-ink hover:text-white`,
  /** The one main action on a dark band: highlighter yellow with ink text (about 13:1). */
  accent: `${base} bg-highlight text-ink hover:bg-[#ffdd66]`,
  /** For use on the dark band. */
  light: `${base} bg-paper text-ink hover:bg-white`,
  /** Header call to action: a little smaller than the page buttons, still a 44px target. */
  compact: `${shape} min-h-11 px-5 py-2 text-body bg-ink text-white hover:bg-[#2c313a]`,
} as const;

export const textLink =
  "font-semibold text-ink underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-ink";

/** Section label in the "audit report" style: a mono caption with a highlighter square. */
export const eyebrow =
  "inline-flex items-center gap-2 font-mono text-meta font-semibold uppercase tracking-[0.12em] text-ink-soft before:block before:size-2.5 before:rounded-[2px] before:bg-highlight before:content-['']";

/** The same label on the dark band. */
export const eyebrowNight =
  "inline-flex items-center gap-2 font-mono text-meta font-semibold uppercase tracking-[0.12em] text-night-soft before:block before:size-2.5 before:rounded-[2px] before:bg-highlight before:content-['']";

export const h2 = "text-h2 font-semibold tracking-tight text-ink sm:text-h2-lg";

export const sectionLead = "mt-4 max-w-2xl text-lead text-ink-soft";

export const navLinkClass =
  "inline-flex min-h-11 items-center rounded-full px-3.5 text-body text-ink-soft hover:bg-wash hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink aria-[current=page]:shadow-[inset_0_-3px_0_var(--color-highlight)]";

/** The same links in the phone menu: full-width rows, 48px tall, the current page on a yellow wash. */
export const menuLinkClass =
  "flex min-h-12 items-center rounded-xl px-3 text-lead text-ink hover:bg-wash aria-[current=page]:bg-highlight-wash aria-[current=page]:font-semibold";
