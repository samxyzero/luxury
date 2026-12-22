// Every public route, fetched from the running dev server, still carries what
// a visitor relies on. Start the server first (the luxury-dev preview).
import { test } from "node:test";
import assert from "node:assert/strict";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const ROUTES = ["/", "/products", "/projects", "/services", "/about", "/contact"];

async function page(path) {
  const res = await fetch(BASE + path);
  return { status: res.status, html: await res.text() };
}

function checkCommon(path, { status, html }) {
  assert.equal(status, 200, `${path} answers 200`);
  assert.ok(html.includes("wa.me/"), `${path} links to WhatsApp`);
  assert.ok(html.includes("Quote list,"), `${path} shows the quote list with its count`);
  assert.ok(!html.includes("--font-newsreader") && !html.includes("--font-hanken"), `${path} no longer loads the old fonts`);
  assert.ok(html.includes("--font-playfair") && html.includes("--font-karla"), `${path} loads Playfair Display and Karla`);
}

for (const path of ROUTES) {
  test(`${path} keeps its essentials`, async () => checkCommon(path, await page(path)));
}

test("a product page keeps its essentials", async () => {
  const { html: catalogue } = await page("/products");
  const slug = catalogue.match(/href="\/products\/([a-z0-9-]+)"/)?.[1];
  assert.ok(slug, "the catalogue links to a product");
  const product = await page(`/products/${slug}`);
  checkCommon(`/products/${slug}`, product);
});

test("the home page announces which review is showing", async () => {
  const html = (await page("/")).html.replaceAll("<!-- -->", "");
  assert.match(html, /aria-live="polite"[^>]*>1 of \d+</, "the review position sits in a polite live region");
});

test("the home page closes on the visit section, with no extra call-to-action band", async () => {
  const { html } = await page("/");
  const visit = html.indexOf('aria-labelledby="visit-title"');
  const footer = html.indexOf("<footer");
  assert.ok(visit > 0 && footer > visit, "the visit section comes right before the footer");
});
