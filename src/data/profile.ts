export const profile = {
  name: "Shahriar",
  fullName: "Shahriar Ridom",
  role: "Website email and accessibility fixes",
  email: "info@ridom.dev",
  location: "Bangladesh (UTC+6)",
  headline: "I fix contact forms whose emails never arrive.",
  summary:
    "For small web agencies. I find where a client's message gets lost, repair the form and the domain's mail records, then send test messages through the live form and write down what arrived.",
  siteDescription:
    "Shahriar Ridom repairs website contact forms that stopped delivering email, mainly for small web agencies, and fixes accessibility problems in Next.js and React online stores.",
} as const;

export const socials = {
  email: { label: "Email", href: `mailto:${profile.email}` },
  github: { label: "GitHub", href: "https://github.com/shahriar-ridom" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/shahriar-ridom" },
  source: { label: "This site's source code", href: "https://github.com/shahriar-ridom/portfolio" },
} as const;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Case studies", href: "/work" },
  { label: "About", href: "/about" },
] as const;

export const about = {
  introduction: [
    "I'm a web developer with two services. I repair contact forms that stopped delivering email, so a small web agency can hand that job over. I also fix accessibility problems in Next.js and React online stores.",
    "Both kinds of fault are easy to miss. A form can say “Message sent” when nobody receives it, and a checkout that works with a mouse can stop someone who uses a keyboard. So I send the message, or put the mouse away, before I call anything done.",
    "Outside client work, I build native Linux tools in Rust and GTK4. They keep me close to how software really behaves: focus, input, memory and speed.",
  ],
  approach: [
    {
      title: "Test the real thing",
      body: "I send messages through the live form and move through the live page with a keyboard, before and after the fix.",
    },
    {
      title: "Fix the cause",
      body: "I change the setting or component that causes a problem, so it's fixed everywhere it's used.",
    },
    {
      title: "Show the work",
      body: "Plain notes and a written record of what I changed, with small pull requests when the fix is in code.",
    },
    {
      title: "Be honest",
      body: "I tell you what I found, what I fixed and what still needs work. I don't promise what I can't deliver.",
    },
  ],
  toolbox: [
    { group: "Email", items: ["Resend", "SMTP", "SPF, DKIM and DMARC", "Cloudflare DNS"] },
    { group: "Accessibility", items: ["WCAG 2.2", "NVDA", "axe", "keyboard and zoom testing"] },
    { group: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"] },
    { group: "Systems", items: ["Rust", "GTK4", "GStreamer", "Linux"] },
  ],
} as const;

/**
 * The one address the live site answers on. Vercel redirects ridom.dev to www, so canonicals,
 * og:url, the sitemap and robots.txt must all use www, or every one of them points at a redirect.
 */
export const productionSiteUrl = "https://www.ridom.dev";

function resolveSiteUrl(): string {
  const vercel = process.env.VERCEL_ENV;
  if (vercel === "production") return productionSiteUrl;
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  if (vercel === "preview" && process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

/** False on preview deployments, which must never be indexed. */
export const isIndexable = process.env.VERCEL_ENV !== "preview";
