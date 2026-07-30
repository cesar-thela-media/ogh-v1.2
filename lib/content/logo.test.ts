import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

describe("brand logo asset", () => {
  test("public/ogh-logo.png exists as a real PNG", () => {
    const p = path.join(process.cwd(), "public/ogh-logo.png");
    expect(fs.existsSync(p)).toBe(true);
    const buf = fs.readFileSync(p);
    expect(buf.length).toBeGreaterThan(100);
    // PNG signature
    expect(buf[0]).toBe(0x89);
    expect(buf[1]).toBe(0x50);
    expect(buf[2]).toBe(0x4e);
    expect(buf[3]).toBe(0x47);
  });

  test("logo component references /ogh-logo.png", () => {
    const src = fs.readFileSync(
      path.join(process.cwd(), "assets/logo/logo.tsx"),
      "utf8",
    );
    expect(src).toContain("/ogh-logo.png");
  });
});
