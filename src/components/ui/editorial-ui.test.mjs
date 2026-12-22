import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

test("editorial foundation includes accessible interaction and motion rules", async () => {
  const css = await source("styles/editorial.css");

  assert.match(css, /--editorial-accent:\s*#1f5c3f/i);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /min-height:\s*44px/);
});

test("inner pages share one accessible stylesheet in the home style", async () => {
  const css = await source("styles/site.css");

  assert.match(css, /Bebas Neue/);
  assert.match(css, /--forest:\s*#1f4d3a/i);
  assert.match(css, /:focus-visible/);
});

test("newsletter email field has an accessible name", async () => {
  const newsletter = await source("components/NewsletterPopup.astro");

  assert.match(newsletter, /id="nl-email"[\s\S]*aria-label=/);
  assert.match(newsletter, /event\.key === 'Escape'/);
  assert.match(newsletter, /event\.key === 'Tab'/);
  assert.match(newsletter, /previouslyFocused\?\.focus/);
});
