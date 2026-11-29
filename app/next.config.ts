import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseOrigin = supabaseUrl ? new URL(supabaseUrl).origin : null;

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      `form-action 'self'${supabaseOrigin ? ` ${supabaseOrigin}` : ""}`,
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "media-src 'self'",
      `connect-src 'self'${supabaseOrigin ? ` ${supabaseOrigin} ${supabaseOrigin.replace(/^https:/, "wss:")}` : ""}`,
    ].join("; "),
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  // The authenticated weekly cohort route uses an explicit force-dynamic
  // segment config and must not be statically cached.
  cacheComponents: false,
  partialPrefetching: false,
  async redirects() {
    return [
      {
        source: "/guides/hvac-customer-acquisition-cost",
        destination: "/tools/hvac-lead-cost-calculator",
        permanent: true,
      },
      {
        source: "/compare/hvac-lead-generation-alternatives",
        destination: "/compare/purchased-leads-vs-proactive-prospecting",
        permanent: true,
      },
      {
        source: "/compare/servicetitan-vs-housecall-pro-vs-jobber-for-small-hvac-shops",
        destination: "/compare",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
