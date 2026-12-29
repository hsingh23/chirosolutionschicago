import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { contactMailto } from "../lib/contactMailto.ts";

const SITE = "https://www.chirosolutionschicago.com";
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const exists = (path) => existsSync(new URL(`../${path}`, import.meta.url));
const posts = readdirSync(new URL("../app/blog/posts/", import.meta.url)).map((file) => file.replace(/\.mdx?$/, ""));

test("the contact form keeps the whole message", () => {
  const url = new URL(contactMailto({ name: "Ana & Bo", email: "ana@example.com", message: "Is 5pm ok?\nThanks" }));
  assert.equal(url.pathname, "chirosolutionschicago@gmail.com");
  assert.equal(url.searchParams.get("subject"), "Website message from Ana & Bo");
  assert.equal(url.searchParams.get("body"), "Is 5pm ok?\r\nThanks\r\n\r\nAna & Bo\r\nana@example.com");
});

test("the sitemap lists every blog post and only real pages", () => {
  const paths = [...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
    assert.ok(url.startsWith(`${SITE}/`), url);
    return new URL(url).pathname;
  });
  for (const slug of posts) assert.ok(paths.includes(`/blog/${slug}`), `${slug} is missing from the sitemap`);
  for (const path of paths.filter((p) => !p.startsWith("/blog/"))) assert.ok(exists(`app${path}/page.tsx`), path);
});

test("robots.txt points at this site's sitemap", () => {
  assert.match(read("public/robots.txt"), new RegExp(`^Sitemap: ${SITE}/sitemap\\.xml$`, "m"));
});

test("images used on pages and in posts exist", () => {
  const files = readdirSync(new URL("../app/", import.meta.url), { recursive: true })
    .filter((file) => /\.(tsx|md)$/.test(file))
    .map((file) => `app/${file}`);
  for (const file of files) {
    for (const [, path] of read(file).matchAll(/["'](\/[^"'\n]+\.(?:jpe?g|png|webp))["']/g)) {
      assert.ok(exists(`public${path}`), `${file} uses ${path}`);
    }
  }
});

test("service links open a real service", () => {
  const ids = [...read("app/services/page.tsx").matchAll(/^ {4}id: "([^"]+)"/gm)].map(([, id]) => id);
  for (const [, id] of read("components/Footer.tsx").matchAll(/\/services\?service=([\w-]+)/g)) {
    assert.ok(ids.includes(id), id);
  }
});
