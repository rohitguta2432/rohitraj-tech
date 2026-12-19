import type { NextConfig } from "next";

// Google Ads conversion beacons go to the visitor's country Google domain
// (google.co.in, google.co.uk, …) and CSP can't wildcard a TLD, so list the
// domains for the geos we advertise in. Other countries still convert via
// googleadservices.com; they just lose the first-party beacon.
const googleCountryDomains = [
  'com', 'co.in', 'co.uk', 'ca', 'com.au', 'ae', 'com.sg', 'de', 'fr', 'nl', 'ie',
].map((tld) => `https://www.google.${tld}`).join(' ');

const securityHeaders = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
  {
    key: 'Content-Security-Policy',
    // Google hosts per Google's GA4 + Google Ads CSP guidance (gtag.js loads
    // from googletagmanager.com, then beacons/frames to the Ads hosts).
    // GA4 sends page_view hits to the bare analytics.google.com host, which the
    // *.analytics.google.com wildcard does not cover, so it is listed on its own.
    value: `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.googletagmanager.com https://*.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com ${googleCountryDomains} https://api.indexnow.org https://api.openai.com https://api.anthropic.com; frame-src https://td.doubleclick.net https://bid.g.doubleclick.net https://www.googletagmanager.com; frame-ancestors 'none'; form-action 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests`,
  },
];

const nextConfig: NextConfig = {
  // Pin the workspace root so builds inside git worktrees don't resolve
  // files from the main checkout (multiple lockfiles confuse the inference).
  turbopack: {
    root: new URL('.', import.meta.url).pathname,
  },
  images: {
    // Optimized images are keyed by URL and the source files rarely change,
    // so let browsers and the CDN keep them for a month (default is 4 hours).
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    const retired = [
      // Historical article references now resolve to their catalog destinations.
      { source: '/projects/rohitrajtech', destination: '/projects/rohitraj-site', permanent: true },
      { source: '/projects/rag-for-sql', destination: '/projects/stellarmind', permanent: true },
      { source: '/projects/resolvr', destination: '/agents/resolvr', permanent: true },
      { source: '/ai-projects', destination: '/projects', permanent: true },
      // Removed 2026-12-13: off-topic posts with no search traffic in 90 days.
      { source: '/notes/open-notebook-vs-khoj-vs-surfsense-notebooklm-2026', destination: '/notes', permanent: true },
      { source: '/notes/build-enterprise-deal-matching-platform-spring-boot-nextjs', destination: '/projects/synflow', permanent: true },
      { source: '/notes/expo-av-audio-streaming-react-native', destination: '/projects/sanatanapp', permanent: true },
      { source: '/notes/microservices-vs-monolith-startup', destination: '/notes/how-to-build-saas-mvp-2026', permanent: true },
      { source: '/notes/kimi-k2-7-code-vs-claude-opus-gpt-2026', destination: '/notes', permanent: true },
      { source: '/notes/claude-opus-4-8-vs-4-7-developers-2026', destination: '/notes', permanent: true },
      { source: '/notes/vibethinker-3b-tiny-reasoning-model-guide-2026', destination: '/notes', permanent: true },
      { source: '/notes/gemini-3-6-flash-vs-3-5-flash-lite-guide-2026', destination: '/notes', permanent: true },
      { source: '/notes/claude-fable-5-developer-guide-2026', destination: '/notes', permanent: true },
      { source: '/notes/upi-fraud-805-crore-why-i-built-offline-scam-detector', destination: '/projects/scamrakshak', permanent: true },
      { source: '/notes/self-host-n8n-vs-zapier-cost-india-2026', destination: '/notes', permanent: true },
      { source: '/notes/build-app-like-uber-zomato-architecture-cost', destination: '/notes/india-vs-us-mvp-developer-cost-2026', permanent: true },
      { source: '/notes/react-native-vs-flutter-2026', destination: '/notes/india-vs-us-mvp-developer-cost-2026', permanent: true },
      // Merged 2026-12-13: overlapping posts consolidated into stronger pages.
      { source: '/notes/v0-by-vercel-vs-hire-developer-2026', destination: '/notes/bolt-new-vs-hire-developer-2026', permanent: true },
      { source: '/notes/devin-ai-vs-hire-developer-2026', destination: '/notes/bolt-new-vs-hire-developer-2026', permanent: true },
      { source: '/notes/cursor-ai-vs-hire-developer-2026', destination: '/notes/bolt-new-vs-hire-developer-2026', permanent: true },
      { source: '/notes/replit-agent-vs-hire-developer-2026', destination: '/notes/bolt-new-vs-hire-developer-2026', permanent: true },
      { source: '/notes/claude-code-vs-hire-developer-2026', destination: '/notes/bolt-new-vs-hire-developer-2026', permanent: true },
      { source: '/notes/hire-ios-developer-india-mvp-2026', destination: '/notes/india-vs-us-mvp-developer-cost-2026', permanent: true },
      { source: '/notes/hire-flutter-developer-india-2026', destination: '/notes/india-vs-us-mvp-developer-cost-2026', permanent: true },
      { source: '/notes/hire-react-native-developer-india-2026', destination: '/notes/india-vs-us-mvp-developer-cost-2026', permanent: true },
      { source: '/notes/6-week-mvp-tech-stack-2026', destination: '/notes/how-to-build-saas-mvp-2026', permanent: true },
      { source: '/notes/6-week-mvp-sprint-week-by-week-breakdown', destination: '/notes/how-to-build-saas-mvp-2026', permanent: true },
      { source: '/notes/6-week-mvp-vs-3-month-agency-which-ships-first', destination: '/notes/how-to-build-saas-mvp-2026', permanent: true },
      { source: '/notes/what-15k-mvp-actually-includes-vs-50k-agency-quote', destination: '/notes/how-to-build-saas-mvp-2026', permanent: true },
      { source: '/notes/why-your-mvp-should-cost-under-10k', destination: '/notes/how-to-build-saas-mvp-2026', permanent: true },
      { source: '/notes/forward-deployed-engineer-hiring-process-2026', destination: '/notes/what-does-a-forward-deployed-engineer-do-2026', permanent: true },
      { source: '/notes/deepseek-v4-vision-cheapest-multimodal-api-2026', destination: '/notes/deepseek-v4-flash-vision-exp-api-guide-2026', permanent: true },
      { source: '/notes/hire-ai-engineer-india-2026', destination: '/services/fractional-ai-engineer', permanent: true },
      { source: '/notes/freelance-ai-engineer-project-scope-2026', destination: '/services/fractional-ai-engineer', permanent: true },
      { source: '/notes/hire-freelance-developer-vs-agency-india', destination: '/services/fractional-ai-engineer', permanent: true },
      { source: '/notes/why-ai-pilots-fail-production-2026', destination: '/services/forward-deployed-engineer', permanent: true },
      { source: '/notes/ai-dev-week-2026-23', destination: '/notes', permanent: true },
      { source: '/notes/ai-dev-week-2026-24', destination: '/notes', permanent: true },
      { source: '/notes/ai-dev-week-2026-26', destination: '/notes', permanent: true },
      { source: '/notes/ai-dev-week-2026-31', destination: '/notes', permanent: true },
      { source: '/notes/ai-dev-week-2026-32', destination: '/notes', permanent: true },
      { source: '/notes/ai-dev-week-2026-33', destination: '/notes', permanent: true },
      { source: '/notes/ai-dev-week-2026-35', destination: '/notes', permanent: true },
      { source: '/notes/ai-dev-week-2026-39', destination: '/notes', permanent: true },
      // Removed 2026-10-24: zero search impressions in 90 days. /repos repeated
      // /projects (every project links its repo); the /reliability pages were a
      // k6/Postman/Kafka showcase from the backend-consulting era.
      { source: '/repos', destination: '/projects', permanent: true },
      { source: '/reliability/:path*', destination: '/services/forward-deployed-engineer', permanent: true },
      // Weekly roundups pruned 2026-09-26 (stale news, zero impressions, never
      // crawled). Old crosspost links land on the notes hub instead of a 404.
      {
        source: '/notes/:slug(ai-dev-week-2026-22|ai-dev-week-2026-25|ai-dev-week-2026-27|ai-dev-week-2026-28|ai-dev-week-2026-29|ai-dev-week-2026-30)',
        destination: '/notes',
        permanent: true,
      },
    ];
    return [
      ...retired,
      // The same pages under an old locale prefix go straight to the replacement.
      // Search still shows these URLs, and the general rule below would add a hop.
      ...retired.map((rule) => ({ ...rule, source: `/:locale(en|hi|fr|de|ar)${rule.source}` })),
      // Site is English-only at bare paths now. Locale-prefixed URLs
      // (/en/*, /hi/*, …) are the previously indexed URLs — 301 them to the
      // bare path so link equity consolidates on one URL per page.
      {
        source: '/:locale(en|hi|fr|de|ar)',
        destination: '/',
        permanent: true,
      },
      {
        source: '/:locale(en|hi|fr|de|ar)/blog/:slug*',
        destination: '/notes/:slug*',
        permanent: true,
      },
      {
        source: '/:locale(en|hi|fr|de|ar)/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/notes',
        permanent: true,
      },
      {
        source: '/blog/:slug*',
        destination: '/notes/:slug*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
