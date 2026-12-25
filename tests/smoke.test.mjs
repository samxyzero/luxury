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

test("a product page offers its own WhatsApp bar on phones instead of the floating button", async () => {
  const { html: catalogue } = await page("/products");
  const slug = catalogue.match(/href="\/products\/([a-z0-9-]+)"/)?.[1];
  const { html } = await page(`/products/${slug}`);
  assert.ok(html.includes('aria-label="Ask about this range"'), "the product page has the ask bar");
  assert.match(html, /aria-label="Chat with us on WhatsApp" class="[^"]*\bmax-lg:hidden\b/, "on product pages the floating button stands aside only below lg, where the ask bar is");
  const { html: home } = await page("/");
  assert.ok(home.includes('aria-label="Chat with us on WhatsApp"'), "the floating WhatsApp button stays everywhere else");
});

test("catalogue categories are toggle buttons with their state exposed", async () => {
  const { html } = await page("/products");
  assert.match(html, /aria-pressed="true"[^>]*>All categories/, "the selected category says it is pressed");
});

test("the projects filter shows how many rooms each kind holds", async () => {
  const html = (await page("/projects")).html.replaceAll("<!-- -->", "");
  assert.match(html, /aria-pressed="true"[^>]*>All projects<data[^>]*>\d+<\/data>/, "the selected filter carries its count");
});

test("services are numbered, one row each", async () => {
  const html = (await page("/services")).html.replaceAll("<!-- -->", "");
  assert.match(html, /<data value="1"[^>]*>01<\/data>/, "the first service is numbered 01");
});

test("the about page sets its figures on the navy band", async () => {
  const { html } = await page("/about");
  assert.match(html, /aria-labelledby="figures-title" class="[^"]*\bon-band\b/, "the figures section stands on the navy band");
});

test("the contact form keeps its labelled fields and the FAQ follows", async () => {
  const { html } = await page("/contact");
  for (const label of ["Name", "Phone", "Email", "Message"]) assert.ok(html.includes(`>${label}<`), `the ${label} field keeps its label`);
  assert.ok(html.indexOf('id="faq-title"') > html.indexOf("Send a message"), "the FAQ follows the form");
});

test("the floating WhatsApp button draws its focus ring inside its own navy", async () => {
  const { html } = await page("/");
  const cls = html.match(/aria-label="Chat with us on WhatsApp" class="([^"]*)"/)?.[1] ?? "";
  assert.match(cls, /\bon-band\b/, "the button takes the band's brass focus colour");
  assert.match(cls, /focus-visible:-outline-offset-4/, "the ring is inset, so it sits on navy over any ground");
});

test("each catalogue card pins from a round button on its photograph", async () => {
  const { html } = await page("/products");
  assert.match(html, /<button[^>]*aria-label="Add [^"]+ to quote list"/, "the pin names the range it adds");
});

test("the about story gives the words seven columns and the photograph five", async () => {
  const { html } = await page("/about");
  assert.match(html, /<article class="[^"]*\blg:col-span-7\b/, "the story column spans seven");
});
