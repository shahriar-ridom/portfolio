import type { Finding } from "@/components/finding-card";

/**
 * Case studies: real accessibility work a store owner can check line by line.
 * Keep every claim true. No invented clients, results or merges.
 *
 * When a maintainer merges or closes the work, change `status` (and `statusDate`) only:
 * every label and sentence on the site that depends on it is derived from these two fields.
 */
export type CaseStudyStatus = "under-review" | "merged" | "closed";

export type CaseStudyFix = {
  title: string;
  rule: string;
  who: string;
  fix: string;
};

export type CaseStudyExample = Omit<Finding, "status"> & { after: string };

export type CaseStudy = {
  slug: string;
  title: string;
  /** One or two sentences for lists and meta descriptions. */
  summary: string;
  /** Who reviews the work, used in the status label ("Under review by Saleor"). */
  reviewer: string;
  status: CaseStudyStatus;
  /** ISO date the work was published, opened or last changed status. */
  publishedAt: string;
  statusDate: string;
  project: { name: string; description: string; href: string };
  stack: string[];
  standard: string;
  scope: string;
  links: { label: string; href: string }[];
  problem: string[];
  method: string[];
  fixes: CaseStudyFix[];
  examples: CaseStudyExample[];
  notChanged: { intro: string; items: string[] };
  testing: { done: string[]; notDone: string[] };
  forYourStore: string;
};

const statusLabels: Record<CaseStudyStatus, (reviewer: string) => string> = {
  "under-review": (r) => `Under review by ${r}`,
  merged: (r) => `Merged by ${r}`,
  closed: (r) => `Not merged by ${r}`,
};

export function caseStudyStatusLabel(study: Pick<CaseStudy, "status" | "reviewer">): string {
  return statusLabels[study.status](study.reviewer);
}

/** The line under each before-and-after example, so it never claims more than the status allows. */
export function caseStudyFixStatus(study: Pick<CaseStudy, "status" | "reviewer">): string {
  switch (study.status) {
    case "merged":
      return `Fixed, and merged into ${study.reviewer}'s code`;
    case "closed":
      return "Fixed on my branch, not merged upstream";
    default:
      return `Fixed on my branch, sent to ${study.reviewer} for review`;
  }
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "saleor-storefront-wcag-2-2",
    title: "WCAG 2.2 fixes for Saleor's open-source Next.js store",
    summary:
      "I checked the shopping path of Saleor's official Next.js storefront against WCAG 2.2 AA and sent eight fixes as one pull request, one commit per problem.",
    reviewer: "Saleor",
    status: "under-review",
    publishedAt: "2026-12-12",
    statusDate: "2026-12-12",
    project: {
      name: "Saleor Paper",
      description:
        "The official open-source storefront for Saleor. New Saleor stores start from it, so a barrier here ships to every store that copies it.",
      href: "https://github.com/saleor/storefront",
    },
    stack: ["Next.js 16 (App Router)", "React Server Components", "TypeScript", "Tailwind CSS"],
    standard: "WCAG 2.2 level AA",
    scope: "Home, product listing, product page, cart and checkout",
    links: [
      { label: "The pull request on GitHub (#1284)", href: "https://github.com/saleor/storefront/pull/1284" },
      {
        label: "My branch with the eight commits",
        href: "https://github.com/shahriar-ridom/storefront/tree/fix/wcag-2-2-accessibility",
      },
      { label: "Saleor's storefront code", href: "https://github.com/saleor/storefront" },
    ],
    problem: [
      "Saleor Paper is built on the same stack many small US and EU stores use: Next.js, React and Tailwind. Most of it works well, but a few things in it stop people who shop with a keyboard, a screen reader or a touch screen.",
      "The worst was at checkout. When an address field had an error, the field only turned red. A screen reader user sent back to the field heard its label, but never heard what was wrong with it.",
    ],
    method: [
      "Read the components behind each page by hand, checking landmarks, focus order, visible focus, labels, error messages, ARIA, alt text and target sizes.",
      "Ran an automated lint pass (eslint-plugin-jsx-a11y, strict rules) over all 314 component files.",
      "Measured the theme's text and border colours against their backgrounds with the WCAG contrast formula.",
      "Checked the project's issues and pull requests first, so I wasn't redoing someone else's work.",
    ],
    fixes: [
      {
        title: "Checkout errors weren't linked to their fields",
        rule: "1.3.1 Info and Relationships, 3.3.1 Error Identification, 4.1.2 Name, Role, Value (Level A)",
        who: "Screen reader users, at the step where they pay",
        fix: "Each error message is now tied to its field with aria-describedby, and invalid and required fields say so.",
      },
      {
        title: "Closing the image viewer lost keyboard focus",
        rule: "2.4.3 Focus Order (Level A)",
        who: "Keyboard and screen reader users on every product page",
        fix: "Focus moves into the viewer when it opens and back to the image that opened it when it closes.",
      },
      {
        title: "No way to skip the header",
        rule: "2.4.1 Bypass Blocks (Level A)",
        who: "Keyboard and switch users, on every browse page",
        fix: "A “Skip to main content” link is the first tab stop on browse pages, translated into all eight of the store's languages.",
      },
      {
        title: "The sticky header could hide the focused item",
        rule: "2.4.11 Focus Not Obscured (Minimum) (Level AA, new in 2.2)",
        who: "Keyboard users tabbing back up a page",
        fix: "The page now scrolls with a top margin the height of the header, only where the sticky header is shown.",
      },
      {
        title: "Checkout pages had a main landmark inside another",
        rule: "1.3.1 Info and Relationships (Level A)",
        who: "Screen reader users who move around a page by landmark",
        fix: "The checkout layout's outer wrapper is no longer a main landmark, so each page has exactly one.",
      },
      {
        title: "Some size and colour options were too faint to read",
        rule: "1.4.3 Contrast (Minimum) (Level AA)",
        who: "Low-vision shoppers choosing a variant",
        fix: "Options outside the current combination went from about 2.5:1 to about 7:1, with a dashed border so they still look different.",
      },
      {
        title: "The image viewer's dots were 8px targets",
        rule: "2.5.8 Target Size (Minimum) (Level AA, new in 2.2)",
        who: "Touch screen users and people with tremors",
        fix: "Each dot keeps its look but sits inside a 24px button.",
      },
      {
        title: "The free shipping message was just under the contrast minimum",
        rule: "1.4.3 Contrast (Minimum) (Level AA)",
        who: "Low-vision shoppers",
        fix: "The success green is a little darker, from about 4.4:1 to about 5.0:1.",
      },
    ],
    examples: [
      {
        title: "Checkout errors were shown in red only",
        impact: "Blocks checkout",
        where: "Checkout, address form",
        rule: "WCAG 3.3.1 Error Identification (Level A)",
        who: "Screen reader users heard the field's label but not what was wrong.",
        diff: [
          { kind: "same", text: "<input" },
          { kind: "add", text: "  aria-invalid={error ? true : undefined}" },
          { kind: "add", text: "  aria-describedby={error ? `${id}-error` : undefined}" },
          { kind: "same", text: '  className={cn("h-12", error && "border-destructive")} />' },
          { kind: "del", text: "<p className=\"text-sm text-destructive\">{error}</p>" },
          { kind: "add", text: "<p id={`${id}-error`} className=\"text-sm text-destructive\">{error}</p>" },
        ],
        after: "A screen reader now reads the error with the field, and says the field is invalid.",
      },
      {
        title: "Focus was lost when the image viewer closed",
        impact: "Breaks keyboard use",
        where: "Product page, full-screen image viewer",
        rule: "WCAG 2.4.3 Focus Order (Level A)",
        who: "Keyboard users were sent back to the top of the page after viewing an image.",
        diff: [
          { kind: "del", text: "onCloseAutoFocus={(e) => e.preventDefault()}" },
          { kind: "add", text: "onCloseAutoFocus={(e) => {" },
          { kind: "add", text: "  e.preventDefault();" },
          { kind: "add", text: "  returnFocusRef.current?.focus({ preventScroll: true });" },
          { kind: "add", text: "}}" },
        ],
        after: "Focus goes back to the image the shopper opened, so they carry on where they were.",
      },
      {
        title: "Variant options were too faint to read",
        impact: "Hard to read",
        where: "Product page, size and colour options",
        rule: "WCAG 1.4.3 Contrast (Minimum) (Level AA)",
        who: "Low-vision shoppers couldn't read options outside the current combination (about 2.5:1).",
        diff: [
          { kind: "del", text: "border-border/70 text-muted-foreground/55" },
          { kind: "add", text: "border-dashed border-muted-foreground/40 text-muted-foreground" },
        ],
        after: "The text is now about 7:1, and a dashed border still shows the option is outside the combination.",
      },
    ],
    notChanged: {
      intro:
        "Some findings need a design decision or testing on the live store, so I listed them in the pull request for the maintainers instead of changing them:",
      items: [
        "Input borders are about 1.25:1 against the page, under the 3:1 that WCAG 1.4.11 asks for when a border is what shows where a field is. Changing it changes the look of the whole store.",
        "“Add to bag” gives screen reader users no message that the item was added, and the button is disabled while adding, which can drop keyboard focus.",
        "Changing a quantity in the cart isn't announced.",
        "A few checkout words, like “(optional)” and “is required”, are in English on translated pages.",
      ],
    },
    testing: {
      done: [
        "Ran the branch locally and checked each change.",
        "Ran the project's own design-token and documentation checks, which passed.",
        "Ran the accessibility lint pass again: no new findings.",
        "Measured every changed colour with the WCAG contrast formula.",
      ],
      notDone: [
        "I haven't tested these changes with a screen reader yet.",
        "The audit covered the code and theme. I didn't run an automated scan against a live Saleor store.",
      ],
    },
    forYourStore:
      "If your store runs on Next.js or React, it probably has some of these same problems, often in checkout, where they cost you sales. I can check your shopping path the same way and send the fixes as small changes your developers can review.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

/** "12 December 2026", fixed to UTC so the server and browser agree. */
export function formatCaseStudyDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
