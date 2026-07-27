import { NextResponse } from "next/server";
import crypto from "node:crypto";

export const dynamic = "force-dynamic";

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  source?: string;
};

const REQUIRED = ["name", "email", "message"] as const;

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 }
    );
  }

  for (const k of REQUIRED) {
    const v = body[k as keyof Payload];
    if (!v || String(v).trim() === "") {
      return NextResponse.json(
        { ok: false, error: `missing_${k}` },
        { status: 400 }
      );
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email))) {
    return NextResponse.json(
      { ok: false, error: "invalid_email" },
      { status: 400 }
    );
  }

  const webhook = process.env.WEBHOOK_URL_CONTACT;
  const secret = process.env.WEBHOOK_HMAC_SECRET;

  if (webhook) {
    const payload = JSON.stringify(body);
    const sig = secret
      ? crypto.createHmac("sha256", secret).update(payload).digest("hex")
      : "";
    try {
      const r = await fetch(webhook, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(sig ? { "x-webhook-signature": sig } : {}),
        },
        body: payload,
      });
      return NextResponse.json(
        { ok: r.ok, forwarded: true },
        { status: r.ok ? 200 : 502 }
      );
    } catch {
      return NextResponse.json(
        { ok: false, forwarded: false, error: "webhook_failed" },
        { status: 502 }
      );
    }
  }

  console.log("[WEBHOOK_MOCK]", JSON.stringify(body));
  return NextResponse.json({ ok: true, forwarded: false, mock: true });
}
