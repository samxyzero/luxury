import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

/**
 * Astryx, dressed in the site's own palette.
 *
 * The page is built on Hallmark's Atelier tokens (app/tokens.css); this theme
 * repeats those exact values for the Astryx components (the enquiry fields, the
 * range switch, the FAQ, the project viewer) so a field and the paragraph
 * beside it are the same paper, the same ink and the same slate.
 *
 * It also has to win a collision. Astryx's core stylesheet seeds
 * --color-accent, --color-error and --color-success on :root in a cascade layer
 * above Tailwind's theme layer — three names the page's tokens use too. The
 * root layout puts this theme on <html>, so its scope covers the whole
 * document and every one of those names resolves to the Atelier value.
 *
 * Edit a colour here and in app/tokens.css together, then rebuild:
 *   npx astryx theme build themes/atelier/atelierTheme.ts
 */

const paper = "oklch(98.5% 0.004 250)";
const paper2 = "oklch(96% 0.007 250)";
const paper3 = "oklch(92.5% 0.010 250)";
const card = "oklch(99.6% 0.003 250)";
const ink = "oklch(22% 0.05 262)";
const ink2 = "oklch(34% 0.04 262)";
const muted = "oklch(48% 0.03 258)";
const rule = "oklch(88% 0.012 255)";
const accent = "oklch(48% 0.10 75)";
const accentInk = "oklch(98.5% 0.004 250)";
const focus = "oklch(48% 0.14 262)";
const error = "oklch(52% 0.19 27)";
const success = "oklch(50% 0.12 150)";
const shade = "oklch(25% 0.05 262";
const band = "oklch(27% 0.09 262)";

export const colorModes = ["light"];

export const atelierTheme = defineTheme({
  name: "atelier",
  extends: neutralTheme,
  typography: {
    // 16px body so every field meets the phone minimum without zooming.
    scale: { base: 16, ratio: 1.2 },
    body: { family: "var(--font-karla)", fallbacks: "system-ui, sans-serif" },
    // Regular serif heads, as on the page: never a bold head in this house.
    heading: {
      family: "var(--font-playfair)",
      fallbacks: "Georgia, serif",
      weight: "400",
      weights: { 1: "400", 2: "400", 3: "400", 4: "400", 5: "400", 6: "400" },
    },
  },
  motion: { fast: 220, medium: 420, ratio: 0.7 },
  tokens: {
    // Surfaces: paper is the page, card is cotton stock, the wells step down.
    "--color-background-body": paper,
    "--color-background-surface": paper,
    "--color-background-card": card,
    "--color-background-popover": card,
    "--color-background-muted": paper2,
    "--color-background-inverted": band,
    "--color-skeleton": paper3,
    "--color-track": paper3,
    "--color-neutral": `${shade} / 0.06)`,
    "--color-overlay": `${ink.replace(")", " / 0.55)")}`,
    "--color-overlay-hover": `${shade} / 0.05)`,
    "--color-overlay-pressed": `${shade} / 0.1)`,
    "--color-tint-hover": ink,
    "--color-shadow": `${shade} / 0.14)`,

    // Ink: three text roles, no more.
    "--color-text-primary": ink,
    "--color-text-secondary": muted,
    "--color-text-disabled": "oklch(66% 0.02 258)",
    "--color-text-accent": accent,
    "--color-on-light": ink,
    "--color-on-dark": accentInk,

    // Hairlines; a field's edge is the muted ink so it clears 3:1 on paper.
    "--color-border": rule,
    "--color-border-emphasized": muted,
    "--color-border-control": muted,

    // The one slate signal, kept under 4% of a screen by the page itself.
    "--color-accent": accent,
    "--color-accent-muted": "oklch(48% 0.10 75 / 0.12)",
    "--color-on-accent": accentInk,
    "--color-icon-primary": ink2,
    "--color-icon-secondary": muted,
    "--color-icon-accent": accent,
    "--color-icon-disabled": "oklch(66% 0.02 258)",

    // Status, toned into the palette.
    "--color-error": error,
    "--color-error-muted": "oklch(52% 0.19 27 / 0.1)",
    "--color-on-error": accentInk,
    "--color-text-error": error,
    "--color-icon-error": error,
    "--color-border-error": error,
    "--color-success": success,
    "--color-success-muted": "oklch(50% 0.12 150 / 0.1)",
    "--color-on-success": accentInk,
    "--color-text-success": success,

    // The focus ring is the page's focus colour, drawn instantly.
    "--focus-outline-color": focus,

    // Atelier corners: pressed card stock, not pills.
    "--radius-none": "0px",
    "--radius-inner": "2px",
    "--radius-element": "3px",

    // A showroom site, not a dense tool: controls stand 44 to 48px, the
    // same height as the page's own hairline buttons.
    "--size-element-sm": "36px",
    "--size-element-md": "44px",
    "--size-element-lg": "48px",
    "--radius-container": "2px",
    "--radius-page": "2px",

    // One light from the top left, in navy, never black.
    "--shadow-low": `0 0 0 1px ${shade} / 0.05), 0.5px 1px 1px ${shade} / 0.08)`,
    "--shadow-med": `0 0 0 1px ${shade} / 0.05), 0.5px 1px 1px ${shade} / 0.08), 3px 8px 14px -6px ${shade} / 0.14)`,
    "--shadow-high": `0 0 0 1px ${shade} / 0.05), 0.5px 1px 1px ${shade} / 0.08), 3px 8px 14px -6px ${shade} / 0.14), 14px 36px 64px -28px ${shade} / 0.3)`,

    // The page's own easing, so a switch and a reveal settle alike.
    "--ease-standard": "cubic-bezier(0.16, 1, 0.3, 1)",
    "--ease-entrance": "cubic-bezier(0.16, 1, 0.3, 1)",
    "--ease-move": "cubic-bezier(0.16, 1, 0.3, 1)",
  },
});
