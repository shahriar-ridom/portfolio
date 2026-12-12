export const profile = {
  name: "Shahriar",
  fullName: "Shahriar Ridom",
  role: "Accessibility fixes for Next.js and React stores",
  email: "info@ridom.dev",
  location: "Bangladesh (UTC+6)",
  headline: "Your store, usable by every customer.",
  summary:
    "I find what stops people who shop with a screen reader, a keyboard or zoom from using your Next.js or React store. Then I fix it in your own code and show you every change, checked against WCAG 2.2 AA.",
  siteDescription:
    "Shahriar Ridom finds and fixes accessibility problems in Next.js and React online stores, in your own code and checked against WCAG 2.2 AA, so every customer can shop and check out.",
} as const;

export const socials = {
  email: { label: "Email", href: `mailto:${profile.email}` },
  github: { label: "GitHub", href: "https://github.com/shahriar-ridom" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/shahriar-ridom" },
  source: { label: "This site's source code", href: "https://github.com/shahriar-ridom/portfolio" },
} as const;

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Case studies", href: "/work" },
  { label: "FAQ", href: "/#faq" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
] as const;

/**
 * Everything the home page says about the service. Keep every claim true: no invented clients,
 * results, prices, reply times or legal promises. Facts carry their source.
 */
export const service = {
  /** Four short, checkable statements shown under the hero. */
  proof: [
    { title: "WCAG 2.2 AA", body: "Every finding is tied to the rule it breaks." },
    { title: "Tested by hand", body: "Keyboard, the NVDA screen reader and 400% zoom, plus axe." },
    { title: "Fixed in your code", body: "Changes arrive as a pull request your team can review." },
    { title: "No overlays", body: "No widget on top of your store. The fixes live in the code." },
  ],

  why: {
    heading: "Shoppers leave when they can't get through checkout.",
    lead: "A missing label or a pop-up that traps the keyboard can end a sale before it starts. It also carries legal risk.",
    facts: [
      {
        figure: "1 in 4",
        body: "More than 1 in 4 adults in the US have some type of disability.",
        source: { label: "CDC, 2026", href: "https://www.cdc.gov/disability-and-health/articles-documents/disability-impacts-all-of-us-infographic.html" },
      },
      {
        figure: "~70%",
        body: "Online stores faced nearly 70% of US website accessibility lawsuits under the ADA in 2025, and most companies sued made under $25 million a year.",
        source: { label: "UsableNet, 2026", href: "https://blog.usablenet.com/ada-web-lawsuit-trends-2026" },
      },
      {
        figure: "June 2025",
        body: "The European Accessibility Act has applied to e-commerce in the EU since 28 June 2025. Very small businesses providing services are exempt.",
        source: { label: "Council of the EU", href: "https://www.consilium.europa.eu/en/policies/accessibility-goods-services/" },
      },
    ],
  },

  offers: {
    heading: "Two ways to work together.",
    lead: "Both cover the pages where people buy: home, category, product, cart and checkout. You get a fixed quote once I've seen your store.",
    items: [
      {
        id: "check",
        name: "Accessibility check",
        forWho: "For stores with developers who can make the fixes.",
        includes: [
          "Manual testing of your key pages with a keyboard, NVDA and zoom",
          "An automated axe scan to catch what's quick to find",
          "A report of each issue: where it is, the WCAG 2.2 rule, who it affects and how to fix it",
          "Issues in priority order, starting with anything that blocks checkout",
        ],
        cta: "Ask about a check",
      },
      {
        id: "fix",
        name: "Check and fix",
        forWho: "For stores that want the problems gone, not just listed.",
        includes: [
          "Everything in the accessibility check",
          "Fixes in your React or Next.js code, sent as pull requests",
          "A retest of every page after the fixes",
          "A before-and-after record of what was found and fixed",
        ],
        cta: "Ask about check and fix",
        featured: true,
      },
    ],
    stores:
      "I work on online stores built with Next.js or React, including headless Shopify front ends, especially home goods, clothing and beauty stores in the US and Europe.",
  },

  process: {
    heading: "How it works.",
    steps: [
      {
        title: "You tell me about your store",
        body: "Send the address, what it's built with and any trouble customers have mentioned. I reply with questions or a fixed quote. Nothing starts until you say yes.",
      },
      {
        title: "I test the pages that make you money",
        body: "Home, category, product, cart and checkout, with a keyboard, a screen reader, zoom and automated tools.",
      },
      {
        title: "I fix the code",
        body: "Each fix is a small, reviewed change in your repository, with notes your team can follow. Your developers stay in control of what ships.",
      },
      {
        title: "I retest and hand over the record",
        body: "I test the same pages again and give you a written report of every problem, the rule it broke and how it was fixed.",
      },
    ],
  },

  report: {
    heading: "What you get for every issue.",
    lead: "Not a score. A list your team can act on, one finding at a time. Here's what each finding covers.",
    fields: [
      { term: "Where", body: "The page, the component and the steps to see the problem." },
      { term: "Rule", body: "The WCAG 2.2 success criterion it breaks, and its level." },
      { term: "Who it affects", body: "Which customers get stuck, and how badly." },
      { term: "Priority", body: "Anything that blocks a purchase comes first." },
      { term: "Fix", body: "The change in your code, or exact steps for your developers." },
      { term: "Retest", body: "How it was checked again after the fix." },
    ],
  },

  honesty:
    "I won't promise that my work protects you from a lawsuit, because no developer honestly can. What you get is a store more people can use, and a written record of what was found and fixed.",

  faq: [
    {
      q: "Which stores do you work on?",
      a: "Online stores built with Next.js or React, including headless Shopify stores with a Next.js or React front end. I don't work on theme-based Shopify, WordPress or Wix sites.",
    },
    {
      q: "What do you need from me?",
      a: "Your store's address to start. For fixes, access to the code repository, or a copy of it, and ideally a staging site where changes can be tested before they go live.",
    },
    {
      q: "Will this make my store compliant, or stop a lawsuit?",
      a: "I test and fix against WCAG 2.2 AA, the newest version of the standard that US settlements and the EU's rules build on. But no developer can honestly promise you won't be sued, and I don't. What I can give you is a store more people can use and a dated record of the work.",
    },
    {
      q: "Why not just install an accessibility widget?",
      a: "Overlay widgets sit on top of your store and don't change the code a screen reader reads, so the barriers stay where they are. I fix the code itself.",
    },
    {
      q: "How much does it cost, and how long does it take?",
      a: "It depends on how many templates your store has and how many problems they have. After I've looked at your store, you get a fixed quote and a date before any work starts.",
    },
    {
      q: "Where are you based?",
      a: "I'm in Bangladesh (UTC+6). I work by email and pull requests, so we don't need to be online at the same time.",
    },
  ],
} as const;

export const about = {
  introduction: [
    "I'm Shahriar, a Next.js and React developer. I help online stores become usable by everyone, including people who shop with a screen reader, a keyboard or zoom.",
    "I came to accessibility through building things myself. When a page doesn't work with a keyboard or a screen reader, it isn't finished, so I test that way before I call anything done.",
    "Outside client work, I build native Linux tools in Rust and GTK4. They keep me close to how software really behaves: focus, input, memory and speed.",
  ],
  approach: [
    {
      title: "Build for everyone",
      body: "If someone can't use a page with a keyboard, a screen reader or zoom, it isn't finished.",
    },
    {
      title: "Fix the cause",
      body: "I change the component that causes a problem, so the fix holds everywhere it's used.",
    },
    {
      title: "Show the work",
      body: "Small pull requests, plain notes and a written record, so your team knows exactly what changed.",
    },
    {
      title: "Be honest",
      body: "I tell you what I found, what I fixed and what still needs work. I don't promise what I can't deliver.",
    },
  ],
  toolbox: [
    { group: "Accessibility", items: ["WCAG 2.2", "NVDA", "axe", "Keyboard and zoom testing"] },
    { group: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"] },
    { group: "Systems", items: ["Rust", "GTK4", "GStreamer", "Linux"] },
  ],
} as const;

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_ENV;
  if (vercel === "production") {
    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
    // A production build must never ship canonicals, sitemap and JSON-LD pointing at localhost.
    throw new Error("NEXT_PUBLIC_SITE_URL must be set for production builds. See .env.example.");
  }
  if (vercel === "preview" && process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

/** False on preview deployments, which must never be indexed. */
export const isIndexable = process.env.VERCEL_ENV !== "preview";
