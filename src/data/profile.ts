export const profile = {
  name: "Shahriar",
  fullName: "Shahriar Ridom",
  role: "Accessibility fixes for Next.js and React stores",
  email: "info@ridom.dev",
  intro: "Hello, I'm Shahriar.",
  headline: "I make online stores usable by everyone.",
  summary:
    "I find and fix accessibility problems in the code of online stores built with Next.js and React, so customers who use a screen reader, a keyboard or zoom can browse, choose and check out. Every fix is checked against WCAG 2.2 AA.",
  siteDescription:
    "Shahriar Ridom finds and fixes accessibility problems in Next.js and React online stores, checked against WCAG 2.2 AA, so every customer can shop and check out.",
} as const;

export const socials = {
  email: { label: "Email", href: `mailto:${profile.email}` },
  github: { label: "GitHub", href: "https://github.com/shahriar-ridom" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/shahriar-ridom" },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
] as const;

/** The accessibility service, shown on the home page. Keep every claim here true: no invented clients or results. */
export const services = {
  heading: "What I do.",
  lead: "I work in your store's own code, so the fixes last and your team can see every change.",
  steps: [
    {
      title: "Check your store",
      body: "I test the pages that matter most: home, category, product, cart and checkout. I use the keyboard alone, the NVDA screen reader, zoom up to 400% and automated tools like axe.",
    },
    {
      title: "Fix the code",
      body: "I fix what I find in your React or Next.js code: missing labels, lost focus, low contrast, missing alt text, unclear error messages, and menus or pop-ups that trap people. You get the changes as a pull request your team can review.",
    },
    {
      title: "Show what changed",
      body: "You get a plain report that lists each problem, the WCAG 2.2 rule it breaks, where it was and how it was fixed. Then I test those pages again.",
    },
  ],
  audience:
    "Small and mid-size online stores in the US and Europe built with Next.js or React, especially home goods, clothing and beauty stores.",
  why: [
    "More than 1 in 4 adults in the US has a disability, according to the CDC. A store they can't use is a sale that never happens.",
    "Most website accessibility lawsuits in the US are filed against online stores, and in the EU the European Accessibility Act has covered most online stores since June 2025.",
  ],
  honesty:
    "I won't promise that my work protects you from a lawsuit, because no developer honestly can. What you get is a store more people can use, and a written record of what was found and fixed.",
} as const;

export const about = {
  introduction: [
    "I'm Shahriar, a Next.js developer. Right now I help online stores built with Next.js and React become usable by everyone, including people who shop with a screen reader, a keyboard or zoom.",
    "In my own projects, I like software that feels native: fast to start, light on memory, and at home on the desktop it runs on.",
    "Many of those projects are Linux-first. I build desktop tools in Rust and GTK4, script my Hyprland setup, and tinker with the small utilities that make a daily workflow smoother.",
  ],
  approach: [
    {
      title: "Build for everyone",
      body: "If someone can't use a page with a keyboard, a screen reader or zoom, it isn't finished. I test that way before I call anything done.",
    },
    {
      title: "Start small, ship early",
      body: "I get a rough version working first, then refine it. A working tool teaches more than a perfect plan.",
    },
    {
      title: "Respect the platform",
      body: "Native toolkits, standard formats, and sensible defaults. If the system already does something well, I use it.",
    },
    {
      title: "Keep it readable",
      body: "Simple code, honest names, small interfaces. Future me is the main reader of everything I write.",
    },
  ],
  interests: [
    "Web accessibility",
    "Systems programming",
    "Linux desktop",
    "Rust",
    "Web development",
    "Tiling window managers",
    "Developer tooling",
  ],
  toolbox: [
    { group: "Languages", items: ["Rust", "TypeScript", "JavaScript", "QML", "Bash"] },
    { group: "Desktop", items: ["GTK4", "GStreamer", "WebKitGTK", "Quickshell", "Hyprland"] },
    { group: "Web", items: ["Next.js", "React", "Tailwind CSS", "Node.js"] },
    { group: "Daily tools", items: ["Neovim", "Git", "Arch Linux", "Linux terminal"] },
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
