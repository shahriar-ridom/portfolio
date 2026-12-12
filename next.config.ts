import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/** Case study images are served from the Cloudflare R2 bucket's public URL, so the CSP must allow that origin. */
function r2Origin(): string {
  try {
    return process.env.R2_PUBLIC_URL ? ` ${new URL(process.env.R2_PUBLIC_URL).origin}` : "";
  } catch {
    return "";
  }
}

// Next inlines its bootstrap scripts, the JSON-LD and (with inlineCss) the stylesheet, and a nonce
// would force every page to render per request, so script/style keep 'unsafe-inline'. Everything
// else is locked down: no plugins, no framing, no foreign forms, same-origin connections only.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${r2Origin()}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  experimental: {
    // Tailwind output is tiny: inline it so CSS never blocks first paint.
    inlineCss: true,
    // Case study image uploads are capped at 4 MB in the app; leave room for the form around them.
    serverActions: { bodySizeLimit: "5mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
