import * as Sentry from "@sentry/nextjs";

import { sentryDsn } from "@/lib/monitoring/sentry-dsn";
import { scrubSentryEvent } from "@/lib/monitoring/sentry-scrub";

const dsn = sentryDsn();

Sentry.init({
  dsn,
  enabled: Boolean(dsn),
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: { allow: ["user-agent", "content-type", "accept", "x-vercel-id", "x-request-id"] },
    httpBodies: [],
    urlQueryParams: false,
    graphQL: { document: false, variables: false },
    genAI: { inputs: false, outputs: false },
    mcp: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    stackFrameVariables: false,
  },
  beforeSend: scrubSentryEvent,
  tracesSampleRate: Number(process.env.SENTRY_TRACES_SAMPLE_RATE ?? "0.05"),
  environment: process.env.SENTRY_ENVIRONMENT ?? process.env.NODE_ENV,
});
