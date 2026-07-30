import { NextResponse } from "next/server";
import crypto from "node:crypto";

export const dynamic = "force-dynamic";

/**
 * Form webhook router.
 *
 * Body:
 * name, email, message (required)
 * phone?, source?, formType?
 *
 * formType maps to env URLs:
 * contact → WEBHOOK_URL_CONTACT
 * schedule → WEBHOOK_URL_SCHEDULE
 * newsletter → WEBHOOK_URL_NEWSLETTER
 * tour → WEBHOOK_URL_TOUR
 * (default) → WEBHOOK_URL_CONTACT, then any of the above
 *
 * Optional HMAC: WEBHOOK_HMAC_SECRET → x-webhook-signature header
 */

export type FormType = "contact" | "schedule" | "newsletter" | "tour";

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  source?: string;
  formType?: FormType | string;
};

const REQUIRED = ["name", "email", "message"] as const;

const WEBHOOK_ENV: Record<string, string | undefined> = {
  contact: process.env.WEBHOOK_URL_CONTACT,
  schedule: process.env.WEBHOOK_URL_SCHEDULE,
  newsletter: process.env.WEBHOOK_URL_NEWSLETTER,
  tour: process.env.WEBHOOK_URL_TOUR,
};

function resolveWebhook(formType?: string): {
  url: string | undefined;
  formType: string;
} {
  const key = (formType || "contact").toLowerCase().trim();
  if (WEBHOOK_ENV[key]) {
    return { url: WEBHOOK_ENV[key], formType: key };
  }
  // Fallback chain so a single CONTACT url still works for all forms
  const fallback =
    process.env.WEBHOOK_URL_CONTACT ||
    process.env.WEBHOOK_URL_SCHEDULE ||
    process.env.WEBHOOK_URL_NEWSLETTER ||
    process.env.WEBHOOK_URL_TOUR;
  return { url: fallback, formType: key || "contact" };
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  for (const k of REQUIRED) {
    const v = body[k as keyof Payload];
    if (!v || String(v).trim() === "") {
      return NextResponse.json(
        { ok: false, error: `missing_${k}` },
        { status: 400 },
      );
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email))) {
    return NextResponse.json(
      { ok: false, error: "invalid_email" },
      { status: 400 },
    );
  }

  const { url: webhook, formType } = resolveWebhook(body.formType);
  const secret = process.env.WEBHOOK_HMAC_SECRET;

  const outbound = {
    ...body,
    formType,
    receivedAt: new Date().toISOString(),
  };

  if (webhook) {
    const payload = JSON.stringify(outbound);
    const sig = secret
      ? crypto.createHmac("sha256", secret).update(payload).digest("hex")
      : "";
    try {
      const r = await fetch(webhook, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-form-type": formType,
          ...(sig ? { "x-webhook-signature": sig } : {}),
        },
        body: payload,
      });
      return NextResponse.json(
        { ok: r.ok, forwarded: true, formType },
        { status: r.ok ? 200 : 502 },
      );
    } catch {
      return NextResponse.json(
        { ok: false, forwarded: false, error: "webhook_failed", formType },
        { status: 502 },
      );
    }
  }

  console.log("[WEBHOOK_MOCK]", formType, JSON.stringify(outbound));
  return NextResponse.json({
    ok: true,
    forwarded: false,
    mock: true,
    formType,
  });
}
