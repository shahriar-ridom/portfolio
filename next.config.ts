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

// Next inlines its bootstrap scripts and the JSON-LD, and React writes inline style attributes; a nonce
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

// The AI Image Detective at /ai is a prebuilt static app in public/ai (source: ai-image-detective).
// It reads Content Credentials with a WebAssembly module in a Web Worker, so its pages need
// 'wasm-unsafe-eval' and blob: workers. Nothing else changes, and no image ever leaves the browser.
const detectiveCsp = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "worker-src 'self' blob:",
  "connect-src 'self'",
  "img-src 'self' blob: data:",
  "style-src 'self'",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  experimental: {
    // inlineCss is off on purpose: on Next 16.4 it put the whole Tailwind sheet (~44 KB) into every
    // page three times (a <style> tag plus twice in the RSC payload). As a linked file it is sent once,
    // cached as immutable by the browser and Vercel's CDN, and reused on every page.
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
  async rewrites() {
    return [{ source: "/ai", destination: "/ai/index.html" }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Later entries win for the same header key, so these override the site-wide CSP on /ai.
      { source: "/ai", headers: [{ key: "Content-Security-Policy", value: detectiveCsp }] },
      { source: "/ai/:path*", headers: [{ key: "Content-Security-Policy", value: detectiveCsp }] },
      {
        source: "/ai/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
