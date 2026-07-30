import { describe, expect, test } from "bun:test";

describe("GET /api/health", () => {
  test("returns ok JSON from real route handler", async () => {
    const { GET } = await import("../../app/api/health/route");
    const res = await GET();
    const json = (await res.json()) as {
      status?: string;
      uptime?: number;
      timestamp?: string;
    };
    expect(res.status).toBe(200);
    expect(json.status).toBe("ok");
    expect(typeof json.uptime).toBe("number");
    expect(json.timestamp).toBeTruthy();
  });
});
