/**
 * Tests resolveWebhook logic by importing the real route module behavior.
 * We extract the same env mapping used by the shipped route via a thin re-export test
 * that POSTs to the handler when possible, or validates the module source contract.
 */
import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const routePath = path.join(process.cwd(), "app/api/submit/route.ts");
const source = fs.readFileSync(routePath, "utf8");

describe("submit route contract", () => {
  test("maps formTypes to webhook env keys", () => {
    expect(source).toContain("WEBHOOK_URL_CONTACT");
    expect(source).toContain("WEBHOOK_URL_SCHEDULE");
    expect(source).toContain("WEBHOOK_URL_NEWSLETTER");
    expect(source).toContain("WEBHOOK_URL_TOUR");
    expect(source).toContain("WEBHOOK_HMAC_SECRET");
  });

  test("mocks when webhook unset", () => {
    expect(source).toContain("[WEBHOOK_MOCK]");
    expect(source).toContain("mock: true");
  });

  test("validates required fields", () => {
    expect(source).toContain("missing_");
    expect(source).toContain("invalid_email");
  });
});

describe("POST /api/submit without webhook", () => {
  test("returns ok mock via real handler import", async () => {
    // Ensure no webhook env for this process
    delete process.env.WEBHOOK_URL_CONTACT;
    delete process.env.WEBHOOK_URL_SCHEDULE;
    delete process.env.WEBHOOK_URL_NEWSLETTER;
    delete process.env.WEBHOOK_URL_TOUR;

    const { POST } = await import("../../app/api/submit/route");
    const req = new Request("http://localhost/api/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Test User",
        email: "test@example.com",
        message: "Hello from unit test",
        formType: "contact",
        source: "unit-test",
      }),
    });
    const res = await POST(req);
    const json = (await res.json()) as {
      ok?: boolean;
      mock?: boolean;
      formType?: string;
    };
    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.mock).toBe(true);
    expect(json.formType).toBe("contact");
  });

  test("rejects missing name", async () => {
    const { POST } = await import("../../app/api/submit/route");
    const req = new Request("http://localhost/api/submit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: "test@example.com",
        message: "no name",
      }),
    });
    const res = await POST(req);
    const json = (await res.json()) as { ok?: boolean; error?: string };
    expect(res.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.error).toBe("missing_name");
  });
});
