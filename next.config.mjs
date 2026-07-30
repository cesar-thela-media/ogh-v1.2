import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone for Docker/Railway only — omit on Vercel (native Next deploy).
  ...(process.env.VERCEL ? {} : { output: "standalone" }),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "oceangloryhomes.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
};

/**
 * Sentry wrapper is always applied so the project is credential-ready.
 * Without SENTRY_AUTH_TOKEN / DSN, source-map upload is disabled and
 * runtime SDK stays off until env is filled.
 */
export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  silent: true,
  // Do not fail production builds if Sentry is not configured
  widenClientFileUpload: false,
  disableLogger: true,
  automaticVercelMonitors: false,
  sourcemaps: {
    disable: !process.env.SENTRY_AUTH_TOKEN,
  },
  // Skip telemetry noise in CI without tokens
  telemetry: false,
});
