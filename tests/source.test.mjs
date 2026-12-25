// Promises checked in the source, for screens the smoke test cannot open
// (the admin behind its sign-in) or data the site does not hold yet (prices).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (f) => readFileSync(new URL(f, root), "utf8");

test("the admin's View Site link stays readable on hover", () => {
  const layout = read("app/admin/(protected)/layout.tsx");
  assert.ok(!layout.includes("hover:text-gold"), "bronze on the dark sidebar is about 2.6:1");
});

test("the tokens carry no unused warm colours from the old palette", () => {
  const tokens = read("app/tokens.css");
  assert.ok(!/--stain-\d/.test(tokens), "the stain tokens are gone");
  assert.ok(!/--color-pencil:/.test(tokens), "the pencil token is gone");
});

test("a range's machine-readable price is in rupees, like the text beside it", () => {
  const card = read("components/catalogue/ProductCard.tsx");
  assert.ok(card.includes("value={product.basePrice / 100}"), "basePrice is stored in paisa");
});
