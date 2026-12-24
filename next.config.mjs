const dev = process.env.NODE_ENV === "development";

/**
 * Only our own origin may run scripts or receive data. Pages are static, so
 * Next's inline bootstrap needs 'unsafe-inline' (a nonce would force every page
 * to render per request). Loom is allowed for VideoWalkthroughFrame.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "frame-src https://www.loom.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  // Lets a production QA build run beside `npm run dev` without sharing .next
  // (NEXT_DIST_DIR=.next-qa). Unset in normal use.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  // Permanent (308) redirects for retired and legacy routes.
  async redirects() {
    return [
      { source: "/pricing", destination: "/contact", permanent: true },
      { source: "/work/ai-receptionist-prototype", destination: "/work/real-estate-voice-agent", permanent: true },
      { source: "/case-studies/ai-receptionist-prototype", destination: "/work/real-estate-voice-agent", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/case-studies/:slug", destination: "/work/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Films carry a version in their name (-v1), so browsers may keep them.
      { source: "/videos/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
