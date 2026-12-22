# Navy and gold redesign of the public site

Date: 2026-12-22 · Status: draft for approval

## Intent and the why

The owner says the site "doesn't look the way I want it to be" and wants it to look
professional, with the whole site improved, not just the home page. After three earlier
passes (warm paper, ink type, a deep royal-blue accent, graphite footer) the look still
misses. The owner accepted the direction the ui-ux-pro-max design search gave for a premium
furniture and hotel furnishing house: **navy as the main colour with an antique gold accent
on a cool near-white ground, Playfair Display headings with Karla text, photo-led pages and
slow, gentle reveals.** They picked approach 2: rebuild every public page on that look.

Luxury Enterprises is a furnishing house in Pokhara, Nepal, selling mattresses, curtains,
sofas, bedding and similar ranges to homes and hotels. Visitors come to see the ranges,
trust the house, and get in touch (WhatsApp first, phone, the contact form, or a showroom
visit). There is no online checkout.

## Goals

- One coherent, professional navy-and-gold design across every public page, the nav bar and
  the footer, so no page feels older than another.
- Photos carry the pages; words stay few (the previous request to "reduce text" still holds).
- Getting in touch is never more than one tap away on any page.
- Works and looks right at 375, 768, 1024 and 1440 px wide; no sideways scrolling.
- Meets the ui-ux-pro-max checklist: 4.5:1 text contrast, visible keyboard focus, 44 px touch
  targets, reduced-motion respected, no emoji icons, hover states of 150 to 300 ms.

## Non-goals

- The admin area (`app/admin`, `components/admin`). It must keep working and must not
  break visually, but it is not redesigned.
- New features: no booking system, AR, room planner, cart or checkout.
- Content changes: products, photos, prices, reviews, FAQs, services, hours and contact
  details stay as they are in the database / JSON fallback. Headings and short interface
  copy may be rewritten.
- Backend, data model, caching and localStorage behaviour stay as they are.

## Anti-goals (a failure even if it technically works)

- Blue everywhere. The owner earlier asked for blue "not too much". Navy is a ground for a
  few deliberate bands (hero overlay, one or two feature bands, the footer) and the text
  colour; it is not the fill of every button, card and border.
- Yellow, cheap-looking gold (#FFD700). Gold is an antique brass, used for thin rules,
  small accents, numerals and the primary button on navy; never big gold fills or gradients.
- Glass and blur everywhere. Frosted translucency is used on the sticky nav bar only.
- A generic template look: centred stacks of identical cards, icon-in-circle feature grids,
  invented testimonials, stock logos or made-up numbers.
- A slower site: no new heavy libraries (no GSAP, no 3D), images stay on next/image.
- Breaking the WhatsApp, phone, enquiry form, pinned ranges, recently viewed, or the
  catalogue-to-product photo morph.

## Constraints

- Stack: Next.js 16.3 App Router (read `node_modules/next/dist/docs` before using a Next
  API), React 19.2, Tailwind v4 with `@theme` tokens in `app/tokens.css`, Astryx 0.7.32 with
  the custom theme `themes/atelier/atelierTheme.ts` (rebuild with
  `npx astryx theme build themes/atelier/atelierTheme.ts`).
- Project rules (CLAUDE.md / AGENTS.md): no raw `<div>`/`<span>`; no `style={{}}`; no raw hex,
  px or arbitrary Tailwind values in components; colours and fonts only through tokens and
  the theme, never `:root` overrides in components.
- Hallmark: the stamp stays the first lines of `app/globals.css` and is rewritten by hand to
  describe this spec (theme: custom, by request); the full Hallmark redesign flow is not run,
  and where Hallmark taste disagrees with this spec (Playfair Display, the navy overlay) the
  spec wins and a waiver line records why; `sloplint` is run and every FAIL fixed (the 48 colour-literal FAILs from the
  generated `atelier.css` are known and pre-existing).
- The admin reads aliases in `app/tokens.css` (`--color-navy`, `--color-gold`,
  `--color-paper-dim`, `--color-stone` and others). They must keep pointing at sensible
  roles of the new palette.
- No writes to the production database. No invented content.
- Every stage is committed and pushed to `main` (the owner reviews on GitHub and the
  deployed site). Each stage must pass `npx tsc --noEmit`, `npx eslint app components lib`
  and `npm run build` before it is pushed.

## Approaches considered

1. **Repaint the current site**: same layouts, new colours, fonts and a reviews-before-CTA
   section. Fastest and safest, but the arrangement of the pages may be part of what the
   owner dislikes.
2. **Rebuild every public page on the new look** *(picked by the owner)*: new layouts for
   home, catalogue, product, projects, services, about, contact, nav and footer, keeping all
   content, data and wiring. Most work, done in pushed stages; gives one coherent design.
3. **Rebuild the home page, repaint the rest**: a middle path, but the inner pages would
   feel older than the home page.

## The design (decided)

### Palette (tokens in `app/tokens.css` and the Atelier theme)

| Role | Value (intent) | Use |
|---|---|---|
| Ground | cool near-white, about `oklch(98.5% 0.004 250)` | page background |
| Ground 2 | a step darker cool grey | alternate bands, image placeholders |
| Ink | navy-black, about `oklch(22% 0.05 262)` | body text, headings on light |
| Ink 2 / muted | navy-greys | secondary and tertiary text, meeting 4.5:1 |
| Navy | deep navy, about `oklch(27% 0.09 262)` | dark bands, hero overlay, footer |
| Gold | antique brass, about `oklch(72% 0.11 80)` | rules, numerals, small marks and the primary button **on navy** |
| Gold ink | darker bronze, about `oklch(48% 0.10 75)` | gold used as text or a button on light grounds (4.5:1) |
| Rule | cool hairline | borders and dividers |

Exact values are the builder's, within the intent, and must pass contrast checks.

### Type

- Headings: **Playfair Display** (regular 400 and 500; no small caps, no italics for emphasis),
  self-hosted through `next/font/google`, replacing Newsreader.
- Text and interface: **Karla** (400, 500, 600), replacing Hanken Grotesk.
- Labels stay sentence case and untracked (Hallmark floor).

### Motion

- Section reveals become gentler: a smaller rise and a fade, kept on the existing CSS
  scroll-driven timelines (no JavaScript; a script-driven observer was removed earlier after
  it caused hydration errors). Scroll-linked reveals have no duration, so "slower" means a
  wider entry range and a shorter travel. Browsers without `view()` simply show the content.
  Timed motion (hover, menu, review swap, hero settle) runs 150 to 300 ms, the hero 400 to
  600 ms. *(Builder call, from the review.)*
- Keep the drifting range-name band and the catalogue-to-product photo morph.
- Everything has a `prefers-reduced-motion` fallback; content is visible without JavaScript.

### Chrome

- **Nav bar:** sticky, slim, frosted translucent light ground with a hairline; wordmark left,
  the five links, then on the right the existing quote-list trigger (pinned ranges, with its
  count and drawer, unchanged in behaviour) and one "Get a quote" button (WhatsApp). The phone
  number moves out of the desktop bar into the mobile menu, the footer and the contact page.
  *(Builder call, from the review.)* Over the home hero it
  starts transparent with light text. Mobile: menu button opening a full-height navy panel.
- **Footer:** navy ground with gold hairlines, replacing graphite. Keeps the current bands:
  the get-in-touch band, the links/showroom/hours grid, the giant wordmark and the
  copyright line, clear of the floating WhatsApp button.
- **Floating WhatsApp button:** stays, restyled to the new palette.

### Pages

Every page keeps its current content and order of information unless noted.

- **Home:** full-bleed showroom photo hero with a navy gradient overlay, headline in white,
  one sentence and two actions (quote, visit). Then: the drifting range band; the range rail;
  homes and hotels as two large photo doors; recent work; the process on a navy band with
  gold numerals and the stats; reviews (name, role, stars; prev/next buttons, no
  auto-rotation, position announced); the visit section. No separate closing call-to-action
  band: the footer's get-in-touch band closes every page, including this one.
  *(Builder call, from the review.)*
  Reviews have no photos in the data, so none are shown.
- **Catalogue (`/products`):** page header with a short line; category filter as a clear
  pill row; product cards with large photos, name, category and "from" price where one
  exists; recently viewed and pinned ranges as they are.
- **Product page:** large photo with the morph, name, price/variants, highlights, material
  and care in a clean two-column layout; sticky "Ask about this" WhatsApp and call actions
  on mobile; related ranges below.
- **Projects:** a photo-led gallery with category filter, larger images, captions under them.
- **Services:** each service as a row with a short description and a photo or a quiet
  numeral, ending in the contact block.
- **About:** the story, the figures on a navy band, the reasons, the partners as a quiet text
  list (no invented logos).
- **Contact:** contact details, map, opening hours and the enquiry form in a clear two-column
  layout, then the FAQ.
- **Shared page header** for inner pages: a short navy or light band with the page title in
  Playfair and a one-line intro, consistent on every inner page.

### Stages (each pushed separately)

1. Foundation: tokens, theme rebuild, fonts, motion timings, nav bar, footer, WhatsApp
   button, page header, admin aliases checked.
2. Home page.
3. Catalogue and product page.
4. Projects and services.
5. About and contact.
6. Sweep: responsive checks at 375/768/1024/1440, contrast, keyboard focus, reduced motion,
   sloplint, final build.

## Left to the builder

- Exact colour values within the stated intent, spacing, and the precise grid of each
  section, within the existing token scale.
- Which existing Astryx components and utilities to reuse or replace.
- Microcopy for headings and buttons, kept short and factual.
