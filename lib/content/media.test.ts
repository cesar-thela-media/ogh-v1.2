/**
 * Unit tests for local image path resolution (real shipped helpers).
 * Run: bun test lib/content/media.test.ts
 */
import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import {
  hasLocalHomeImage,
  localHomeImage,
  primaryHomeImage,
  media,
  communityImage,
} from "./media";
import { homes } from "./homes";

describe("localHomeImage", () => {
  test("returns null for slugs that are not on disk", () => {
    expect(localHomeImage("__does-not-exist-slug__")).toBeNull();
  });

  test("returns a public path only when manifest lists the slug", () => {
    const manifestPath = path.join(process.cwd(), "public/homes/manifest.json");
    expect(fs.existsSync(manifestPath)).toBe(true);
    const manifest = JSON.parse(
      fs.readFileSync(manifestPath, "utf8"),
    ) as Record<string, string>;
    const slugs = Object.keys(manifest);
    expect(slugs.length).toBeGreaterThan(0);
    for (const slug of slugs) {
      const p = localHomeImage(slug);
      expect(p).toBe(manifest[slug]);
      const disk = path.join(process.cwd(), "public", p!.replace(/^\//, ""));
      expect(fs.existsSync(disk)).toBe(true);
      expect(fs.statSync(disk).size).toBeGreaterThan(2000);
    }
  });

  test("hasLocalHomeImage matches localHomeImage", () => {
    for (const h of homes) {
      expect(hasLocalHomeImage(h.slug)).toBe(localHomeImage(h.slug) != null);
    }
  });
});

describe("primaryHomeImage", () => {
  test("prefers local over remote when local exists", () => {
    const withLocal = homes.find((h) => localHomeImage(h.slug));
    if (!withLocal) {
      // still assert fallback path exists
      expect(
        fs.existsSync(
          path.join(process.cwd(), "public/heroes/landing-hero.jpg"),
        ),
      ).toBe(true);
      return;
    }
    const remote = "https://example.com/remote-should-not-win.jpg";
    expect(primaryHomeImage(withLocal.slug, [remote])).toBe(
      localHomeImage(withLocal.slug),
    );
  });

  test("uses remote when no local, else brand fallback", () => {
    const remote = "https://example.com/photo.jpg";
    const result = primaryHomeImage("__no-local__", [remote]);
    expect(result).toBe(remote);
    expect(primaryHomeImage("__no-local__", [])).toBe(media.fallback);
  });

  test("fallback file exists and is non-trivial", () => {
    const disk = path.join(
      process.cwd(),
      "public",
      media.fallback.replace(/^\//, ""),
    );
    expect(fs.existsSync(disk)).toBe(true);
    expect(fs.statSync(disk).size).toBeGreaterThan(2000);
  });
});

describe("communityImage", () => {
  test("every community key maps to an existing local file", () => {
    for (const [slug, url] of Object.entries(media.communities)) {
      const disk = path.join(process.cwd(), "public", url.replace(/^\//, ""));
      expect(fs.existsSync(disk), `${slug} → ${url}`).toBe(true);
      expect(fs.statSync(disk).size).toBeGreaterThan(2000);
      expect(communityImage(slug)).toBe(url);
    }
  });
});

describe("inventory coverage", () => {
  test("every home has a non-empty primary candidate that does not invent missing local paths", () => {
    for (const h of homes) {
      const local = localHomeImage(h.slug);
      if (local) {
        const disk = path.join(
          process.cwd(),
          "public",
          local.replace(/^\//, ""),
        );
        expect(fs.existsSync(disk)).toBe(true);
      }
      const primary = primaryHomeImage(h.slug, h.images);
      expect(typeof primary).toBe("string");
      expect(primary.length).toBeGreaterThan(0);
      // never invent /homes/slug.jpg without manifest
      if (primary.startsWith("/homes/")) {
        expect(localHomeImage(h.slug)).toBe(primary);
      }
    }
  });
});
