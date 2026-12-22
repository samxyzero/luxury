# Navy and Gold Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild every public page, the nav bar and the footer of the Luxury Enterprises site on one navy-and-gold design, keeping all content, data and wiring.

**Architecture:** The whole site already paints through a small set of colour roles (`paper`, `ink`, `ink-2`, `muted`, `rule`, `accent`, `accent-ink`, `card`) declared in `app/tokens.css` and mirrored in the Astryx theme `themes/atelier/atelierTheme.ts`. Task 1 re-points those roles at the new palette and adds two new ones (`band`, the deep navy ground, and `brass`, gold for use on navy), swaps the fonts, and rebuilds the shared chrome; later tasks re-lay out one group of pages each. Two node:test files guard the work: one checks the palette's contrast and that tokens and theme agree, one fetches every public route from the running dev server and checks the features that must survive.

**Tech Stack:** Next.js 16.3 App Router, React 19.2, Tailwind v4 (`@theme static`, `@utility`), Astryx 0.7.32, next/font/google, lucide-react, node:test (Node ≥ 20, no new dependencies).

**Spec:** `docs/superpowers/specs/2026-12-22-navy-gold-redesign-design.md`

## Global Constraints

- No raw `<div>`/`<span>`, no `style={{}}`, no raw hex/px or arbitrary Tailwind values (`bg-[#…]`, `p-[13px]`) in components; colours and fonts only through tokens and the theme.
- Edit a colour in `app/tokens.css` and `themes/atelier/atelierTheme.ts` together, then run `npx astryx theme build themes/atelier/atelierTheme.ts`.
- Read `node_modules/next/dist/docs` before using any Next API not already used in the file.
- Text contrast ≥ 4.5:1; keyboard focus visible and instant; touch targets ≥ 44px (`min-h-11`); hover transitions 150 to 300 ms; every animation has a `prefers-reduced-motion` fallback; content visible without JavaScript.
- Navy is a ground for a few bands (hero overlay, the process band, the about figures band, the footer, the mobile menu) and the text colour; never the fill of every button, card and border.
- Gold is antique brass for thin rules, numerals, small marks and the primary button on navy; on light grounds use `accent` (bronze). Never `#FFD700`, never gold gradients or large gold fills.
- Frosted translucency (backdrop blur) on the sticky nav bar only.
- Headings Playfair Display 400/500, no small caps, no italic emphasis; text Karla 400/500/600; labels sentence case, untracked.
- Scroll reveals stay on CSS `animation-timeline: view()` (no JavaScript observer).
- Keep: WhatsApp links, the quote list drawer and its count, pinned ranges, recently viewed, the catalogue-to-product `ViewTransition` morph, the floating WhatsApp button, the admin aliases in `app/tokens.css`.
- No writes to the production database; no invented reviews, numbers, logos or photos.
- Hallmark stamp stays the first lines of `app/globals.css`, rewritten by hand (`theme: custom (by request)`); run sloplint, fix every FAIL except the known 48 colour-literal FAILs from generated `atelier.css`.
- Every task ends with `npx tsc --noEmit`, `npx eslint app components lib`, `npm test` (dev server running) and `npm run build` all passing, then a commit ending `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and `git push origin main`.

## Review Focus

1. **A phone 375px wide:** no page scrolls sideways; the nav, the floating WhatsApp button and the product page's sticky actions never cover each other. → Each task's browser step measures `document.documentElement.scrollWidth === 375` on its pages; Task 3 checks the sticky bar against the floating button.
2. **Gold on white:** brass text on a light ground fails contrast. → `tests/contrast.test.mjs` asserts `accent` (bronze) on `paper` ≥ 4.5 and brass is only paired with `band`.
3. **Pinned ranges after the nav rebuild:** a visitor who pinned ranges still finds the quote list with its count. → `tests/smoke.test.mjs` asserts the `Quote list,` label on every route.
4. **Old fonts or old warm colours left behind** in a component that hard-codes a class like `bg-paper-2` meant as warm. → smoke test asserts no `--font-newsreader`/`--font-hanken` in the HTML; Task 7 greps for the removed utilities.
5. **The admin after the palette swap:** its `bg-navy`, `text-gold-dim`, `border-stone` aliases still resolve to readable colours. → Task 1's contrast test covers `navy` (alias of `ink`) and `gold-dim` (alias of `accent`) on `paper`; Task 7 opens `/admin/login` in the browser.

---

### Task 1: Foundation — palette, fonts, motion, nav, footer, page header

**Files:**
- Create: `tests/contrast.test.mjs`, `tests/smoke.test.mjs`
- Modify: `package.json` (add `"test": "node --test tests/"`)
- Modify: `app/tokens.css`, `themes/atelier/atelierTheme.ts` (+ regenerated `themes/atelier/atelier.css`, `atelier.js`, `atelier.d.ts`)
- Modify: `app/layout.tsx` (fonts, `themeColor`)
- Modify: `app/globals.css` (stamp, grain removal, motion, `masthead-glass`, `on-band`, `btn-brass` utilities)
- Modify: `components/site/Masthead.tsx`, `components/site/Footer.tsx`, `components/site/WhatsAppButton.tsx`, `components/site/PageHeader.tsx`, `components/site/Timetable.tsx`

**Interfaces:**
- Produces tokens: `--color-paper` (cool near-white ground), `--color-paper-2`, `--color-paper-3`, `--color-card`, `--color-ink` (navy-black), `--color-ink-2`, `--color-muted`, `--color-rule`, `--color-accent` (bronze, for text and buttons on light), `--color-accent-ink`, `--color-band` (deep navy ground), `--color-brass` (gold on navy), `--color-on-ink-2`, `--color-on-ink-rule`; `--color-footer` becomes `var(--color-band)`.
- Produces fonts: `--font-display` → Playfair Display (`--font-playfair`), `--font-body`/`--font-sans` → Karla (`--font-karla`).
- Produces utilities: `on-band` (band ground, paper text, brass focus), `btn-brass` (brass fill, band text, hover paper), `masthead-glass` (translucent paper + backdrop blur + hairline).
- Produces `PageHeader` props unchanged (`trail`, `title`, `intro?`, `aside?`); visual only.

- [ ] **Step 1: Write the failing contrast test** `tests/contrast.test.mjs`

Parse every `--color-*: oklch(L% C H)` in `app/tokens.css`, convert OKLCH → linear sRGB → WCAG relative luminance, and assert:

```js
test("text on the light ground", () => {
  for (const fg of ["ink", "ink-2", "muted", "accent"]) assert.ok(ratio(fg, "paper") >= 4.5, fg);
  assert.ok(ratio("muted", "paper-2") >= 4.5);
});
test("buttons", () => { assert.ok(ratio("accent-ink", "accent") >= 4.5); });
test("navy bands", () => {
  assert.ok(ratio("paper", "band") >= 7);
  assert.ok(ratio("brass", "band") >= 4.5);
  assert.ok(ratio("band", "brass") >= 4.5); // band text on a brass button
});
test("the palette reads as navy and gold", () => {
  assert.ok(hue("band") >= 250 && hue("band") <= 270 && chroma("band") >= 0.06);
  assert.ok(hue("brass") >= 70 && hue("brass") <= 90);
});
test("tokens and theme agree", () => {
  // every const in atelierTheme.ts named paper, paper2, paper3, card, ink, ink2,
  // muted, rule, accent, accentInk equals the token of the same role
});
```

- [ ] **Step 2: Write the smoke test** `tests/smoke.test.mjs`

`BASE = process.env.BASE_URL ?? "http://localhost:3000"`. For each of `/`, `/products`, `/products/<first slug from /products HTML>`, `/projects`, `/services`, `/about`, `/contact`: status 200; HTML contains `wa.me/`; contains `Quote list,`; does not contain `--font-newsreader` or `--font-hanken`. `/products/<slug>` also contains the product name taken from the catalogue link text.

- [ ] **Step 3: Run both, confirm they fail**

Run: `npm test` (dev server running via the preview `luxury-dev`)
Expected: contrast FAIL on `band`/`brass` missing and the hue test; smoke FAIL on `--font-newsreader` present.

- [ ] **Step 4: Re-point the palette** in `app/tokens.css` and the theme constants, intent values:
  `paper oklch(98.5% 0.004 250)`, `paper-2 oklch(96% 0.007 250)`, `paper-3 oklch(92.5% 0.010 250)`, `card oklch(100% 0 0)`, `ink oklch(22% 0.05 262)`, `ink-2 oklch(34% 0.04 262)`, `muted oklch(48% 0.03 258)`, `rule oklch(88% 0.012 255)`, `accent oklch(48% 0.10 75)`, `accent-ink oklch(98.5% 0.004 250)`, `band oklch(27% 0.09 262)`, `brass oklch(76% 0.11 80)`, `focus oklch(48% 0.14 262)`; `on-ink-2`/`on-ink-rule` as paper at 0.74/0.18. Adjust lightness only until the test passes. Theme: `shade` becomes `"oklch(25% 0.05 262"`; `--color-background-inverted` → band. Rebuild the theme.

- [ ] **Step 5: Swap the fonts** in `app/layout.tsx`: `Playfair_Display({ variable: "--font-playfair", weight: ["400","500"], subsets: ["latin"], display: "swap" })`, `Karla({ variable: "--font-karla", subsets: ["latin"], display: "swap" })`; point `--font-display`/`--font-body`/`--font-sans` in tokens and `typography.body/heading.family` in the theme at them (heading weights all `"400"`, 1 may be `"500"`). `themeColor` → `"#fbfcfe"` (the only hex allowed: the Viewport API takes a string; keep the existing comment style).

- [ ] **Step 6: Run the tests, confirm they pass**

Run: `npm test`  Expected: all PASS.

- [ ] **Step 7: Globals** — rewrite the stamp (theme `custom (by request)`, hero, nav, footer and signature per spec; waive line for Playfair: owner accepted the design-search pairing); drop the `--grain`/`--fibre` textures from `body` (a cool clean ground); reveal keyframe `reveal-up` travel `1.25rem`, entry range widened to `entry 0% cover 30%`; add `on-band`, `btn-brass`, `masthead-glass` utilities; `on-footer` uses `--color-band`.

- [ ] **Step 8: Chrome**
  - `Masthead`: `masthead-glass` instead of `paper-ground`; links centred; right side keeps both `QuoteList` instances (desktop/compact) and adds a `btn btn-solid` "Get a quote" link to `https://wa.me/${site.whatsapp}?text=…` (hidden below `sm`); the desktop phone link is removed. Drawer content gets the band ground (`on-band`) with paper links and the phone and address kept.
  - `Footer`: `on-footer` (now band), gold hairlines (`border-brass/30` via a token-backed opacity), `btn-brass` for the WhatsApp action. Bands and links unchanged.
  - `WhatsAppButton`: band ground, paper text, hover brass with band text.
  - `PageHeader`: light ground with an `accent` hairline under the breadcrumb; title `text-display-s` in Playfair; layout unchanged.
  - `Timetable`: today's row marked in `accent` on light and `brass` when `isOnInk`.

- [ ] **Step 9: Browser check** at 1280×800 and 375×812 on `/` and `/contact`: nav frosted over content, quote list visible, footer navy, no sideways scroll (`scrollWidth === innerWidth`), no console errors.

- [ ] **Step 10: Verify and commit** — `npx tsc --noEmit && npx eslint app components lib && npm test && npm run build`, then commit "Foundation for the navy and gold design" and push.

### Task 2: Home page

**Files:** Modify `components/home/Hero.tsx`, `RangeBand.tsx`, `RangeRail.tsx`, `TwoRanges.tsx`, `RecentWork.tsx`, `Process.tsx`, `Reviews.tsx`, `Visit.tsx`, `app/(site)/page.tsx` (order only if needed), `app/globals.css` (`scrim` gradient to band).

**Interfaces:** Consumes Task 1 tokens and utilities. Component props unchanged.

- [ ] **Step 1:** Hero — `scrim` gradients use `--color-band`; headline paper, sentence `on-ink-2`, actions `btn-brass` (quote) + `link-on-ink` (showroom). Nav over the hero stays the frosted light bar (simpler than a transparent variant; note as builder call in the commit body).
- [ ] **Step 2:** RangeBand names in `ink`, hover `accent`; swatches unchanged. RangeRail selected index number in `accent`.
- [ ] **Step 3:** TwoRanges doors: band scrim, brass hairline above the title, arrow circle hover brass.
- [ ] **Step 4:** Process on the band ground (`on-band`): numerals `text-brass`, rules `border-brass/40`, stats in paper with `CountUp` unchanged.
- [ ] **Step 5:** Reviews: stars `fill-accent`, quote mark `text-accent`, prev/next keep `aria-label`s and the "i of n" text; add `aria-live="polite"` to the counter.
- [ ] **Step 6:** Visit: light ground, bronze rule; order on `/` stays Hero, RangeBand, RangeRail, TwoRanges, RecentWork, Process, Reviews, Visit (no extra CTA band).
- [ ] **Step 7:** Browser check 1280 and 375 on `/`: review arrows reach "2 of n", no sideways scroll, contrast of hero text over the brightest part of the photo looked at in a screenshot.
- [ ] **Step 8:** Verify (tsc, eslint, `npm test`, build), commit "Home page in navy and gold", push.

### Task 3: Catalogue and product page

**Files:** Modify `components/catalogue/Catalogue.tsx`, `ProductCard.tsx`, `RecentlyViewed.tsx`, `app/(site)/products/page.tsx`, `app/(site)/products/[slug]/page.tsx`, `components/site/PinButton.tsx`, `components/site/Breadcrumb.tsx`.

**Interfaces:** Consumes Task 1 tokens. Keeps `<ViewTransition name={\`range-photo-${slug}\`} share="morph" default="none">` on both sides.

- [ ] **Step 1:** Catalogue filter becomes a pill row: each category a `min-h-11` rounded-pill button, selected = `bg-ink text-paper`, others hairline `border-rule`; `aria-pressed` on each; count in `num text-muted`.
- [ ] **Step 2:** ProductCard: photo 4:5, name in Playfair `text-xl`, category `text-sm text-muted`, "from" price in `num text-ink` when a price exists (no price → nothing); PinButton top-right of the photo on a paper circle.
- [ ] **Step 3:** Product page: two columns from `lg` (photo 7 cols, details 5 cols, details sticky at `top-24`); highlights as a ruled list; material and care as rows; variants table unchanged in data.
- [ ] **Step 4:** Mobile sticky actions (`lg:hidden`): a bar fixed to the bottom with "Ask on WhatsApp" (`btn-solid`) and a call icon button; the floating `WhatsAppButton` is not rendered on product pages (pass a prop from the layout via pathname check inside `WhatsAppButton`, `usePathname().startsWith("/products/")` → return null) so the two never overlap; add bottom padding equal to the bar to the page.
- [ ] **Step 5:** Browser check: catalogue filter by a category and back; open a product (morph runs); at 375 the sticky bar does not cover the footer's last line; pin a range and see the nav count change.
- [ ] **Step 6:** Verify, commit "Catalogue and product pages in navy and gold", push.

### Task 4: Projects and services

**Files:** Create `components/site/FilterPills.tsx`; modify `components/Gallery.tsx`, `components/catalogue/Catalogue.tsx`, `components/Services.tsx`, `app/(site)/projects/page.tsx`, `app/(site)/services/page.tsx`.

- [ ] **Step 1:** Gallery filter uses the same pill row as the catalogue (extract `components/site/FilterPills.tsx` with props `{ label: string; options: { value: string; label: string; count?: number }[]; value: string; onChange: (v: string) => void }` and use it in both Catalogue and Gallery).
- [ ] **Step 2:** Gallery grid: larger images (2 columns at `md`, the first item spanning both), captions under each in Playfair `text-lg` + category `text-sm text-muted`; the viewer dialog keeps its prev/next and keyboard handling.
- [ ] **Step 3:** Services: each service a row — an `accent` numeral `0n` in Playfair `text-5xl text-accent` (md col 2), title (col 4), description (cols 6); icons dropped (numerals replace them); ends in the existing `Contact` block.
- [ ] **Step 4:** Browser check both pages at 1280 and 375; viewer opens, arrows work, Escape closes.
- [ ] **Step 5:** Verify, commit "Projects and services in navy and gold", push.

### Task 5: About and contact

**Files:** Modify `components/About.tsx`, `components/Partners.tsx`, `components/Contact.tsx`, `components/Faq.tsx`, `app/(site)/about/page.tsx`, `app/(site)/contact/page.tsx`.

- [ ] **Step 1:** About: story in two columns (text 7, a photo 5 if `about` has an image, else the text alone), figures on the band ground (`on-band`, brass numerals), reasons as a ruled list, partners as a quiet comma-free inline list of names.
- [ ] **Step 2:** Contact: two columns from `lg` — details (phone, WhatsApp, email, address with map, hours via `Timetable`) left 5, the enquiry form right 7 on a `card` surface with a hairline; form fields, validation and the localStorage draft unchanged.
- [ ] **Step 3:** FAQ: Astryx accordion kept; heading left 4, items right 8; chevrons in `muted`.
- [ ] **Step 4:** Browser check both at 1280 and 375; submit the form empty and see the inline errors; no sideways scroll.
- [ ] **Step 5:** Verify, commit "About and contact in navy and gold", push.

### Task 6: Sweep

**Files:** Any file the checks flag; `app/globals.css` for removed utilities.

- [ ] **Step 1:** Remove utilities no longer used: `grep -rn "paper-ground\|--grain\|--fibre\|dropcap" app components` → delete dead ones from `globals.css`.
- [ ] **Step 2:** Browser pass at 375, 768, 1024, 1440 on all seven public routes: `scrollWidth === innerWidth`, Tab through the nav and one form with visible focus, emulate `prefers-reduced-motion: reduce` on `/` and confirm content shows without motion.
- [ ] **Step 3:** `/admin/login` renders readable (no invisible text, buttons visible).
- [ ] **Step 4:** `node <hallmark>/scripts/sloplint.mjs app/globals.css components --genre editorial --render --url http://localhost:3000/` → fix every FAIL except the known generated `atelier.css` colour literals; waive or fix REFLEX lines in the stamp.
- [ ] **Step 5:** Verify, commit "Sweep the navy and gold redesign", push.
