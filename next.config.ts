import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

/**
 * CSP note: a nonce-based strict CSP would force every page into dynamic
 * rendering (no static generation / CDN caching) per Next's own docs, which
 * conflicts with this being a fully static portfolio optimized for speed.
 * This policy keeps static generation intact while still restricting
 * scripts/images/connections to same-origin and locking down the classic
 * injection vectors (object-src, base-uri, form-action, frame-ancestors).
 * next/font self-hosts Google Fonts at build time, so no font CDN needs allowing.
 */
// React's dev build needs eval() for error stacks. Production doesn't use it.
const devEval = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${devEval};
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob:;
  font-src 'self';
  connect-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`.replace(/\s{2,}/g, ' ').trim();

const securityHeaders = [
  { key: "Content-Security-Policy", value: cspHeader },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.0.103'],
  poweredByHeader: false,
  // Each language has its own root layout, so the 404 page needs its own document.
  experimental: { globalNotFound: true },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default withBotId(nextConfig);