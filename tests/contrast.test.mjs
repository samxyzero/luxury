// The palette's promises, checked from the source of truth: every colour role
// in app/tokens.css, read as OKLCH and measured as WCAG contrast.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const tokensCss = readFileSync(new URL("app/tokens.css", root), "utf8");
const themeTs = readFileSync(new URL("themes/atelier/atelierTheme.ts", root), "utf8");

/** role -> [L (0..1), C, H] for every opaque `--color-x: oklch(L% C H)` token. */
const tokens = {};
for (const m of tokensCss.matchAll(/--color-([a-z0-9-]+):\s*oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)\)/g)) {
  tokens[m[1]] = [Number(m[2]) / 100, Number(m[3]), Number(m[4])];
}

function get(role) {
  const v = tokens[role];
  assert.ok(v, `--color-${role} is declared as an opaque oklch() token`);
  return v;
}

function luminance(role) {
  const [L, C, H] = get(role);
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}

function ratio(fg, bg) {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("text on the light ground reads at 4.5:1", () => {
  for (const fg of ["ink", "ink-2", "muted", "accent"]) {
    assert.ok(ratio(fg, "paper") >= 4.5, `${fg} on paper is ${ratio(fg, "paper").toFixed(2)}`);
  }
  assert.ok(ratio("muted", "paper-2") >= 4.5, `muted on paper-2 is ${ratio("muted", "paper-2").toFixed(2)}`);
});

test("button text reads on the accent", () => {
  assert.ok(ratio("accent-ink", "accent") >= 4.5, `accent-ink on accent is ${ratio("accent-ink", "accent").toFixed(2)}`);
});

test("navy bands carry paper and brass", () => {
  assert.ok(ratio("paper", "band") >= 7, `paper on band is ${ratio("paper", "band").toFixed(2)}`);
  assert.ok(ratio("brass", "band") >= 4.5, `brass on band is ${ratio("brass", "band").toFixed(2)}`);
});

test("the palette reads as navy and gold", () => {
  const [, bandC, bandH] = get("band");
  const [, , brassH] = get("brass");
  assert.ok(bandH >= 250 && bandH <= 270 && bandC >= 0.06, `band is oklch hue ${bandH}, chroma ${bandC}`);
  assert.ok(brassH >= 70 && brassH <= 90, `brass is oklch hue ${brassH}`);
  const [, , inkH] = get("ink");
  assert.ok(inkH >= 250 && inkH <= 270, `ink is a navy-black, hue ${inkH}`);
});

test("the Astryx theme repeats the token values", () => {
  const roles = { paper: "paper", paper2: "paper-2", paper3: "paper-3", card: "card", ink: "ink", ink2: "ink-2", muted: "muted", rule: "rule", accent: "accent", accentInk: "accent-ink" };
  for (const [name, role] of Object.entries(roles)) {
    const m = themeTs.match(new RegExp(`const ${name} = "oklch\\(([\\d.]+)%\\s+([\\d.]+)\\s+([\\d.]+)\\)"`));
    assert.ok(m, `theme declares const ${name}`);
    assert.deepEqual([Number(m[1]) / 100, Number(m[2]), Number(m[3])], get(role), `theme ${name} matches --color-${role}`);
  }
});

test("the public site paints no gradients", () => {
  const sources = ["app/globals.css", "app/base.css", "app/tokens.css"].map((f) => [f, readFileSync(new URL(f, root), "utf8")]);
  for (const [file, css] of sources) {
    const code = css.replace(/\/\*[\s\S]*?\*\//g, "");
    assert.ok(!/(linear|radial|conic)-gradient\(/.test(code), `${file} has no gradient`);
  }
});

test("photographs carry no warm sepia tint", () => {
  for (const f of ["app/globals.css", "app/base.css"]) {
    const code = readFileSync(new URL(f, root), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    assert.ok(!/sepia\(/.test(code), `${f} tints no photograph sepia`);
  }
});
