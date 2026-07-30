/**
 * Sentry browser SDK. only initializes when NEXT_PUBLIC_SENTRY_DSN is set.
 * Safe to ship without credentials (no-op).
 */
import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT || process.env.NODE_ENV,
    tracesSampleRate: Number(process.env.NEXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE ?? "0.1"),
    // Keep quiet until you intentionally enable in production
    enabled: process.env.NODE_ENV === "production" || process.env.SENTRY_ENABLE === "true",
  });
}
