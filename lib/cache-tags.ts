/**
 * Cache tags for the public site's content reads (lib/content.ts). Each admin
 * save expires the one tag it changed (lib/actions/*), so editing a review
 * does not throw away the cached catalogue.
 */
export const CONTENT_TAGS = {
  site: "content:site",
  products: "content:products",
  services: "content:services",
  gallery: "content:gallery",
  reviews: "content:reviews",
  faqs: "content:faqs",
  partners: "content:partners",
} as const;

export type ContentTag = (typeof CONTENT_TAGS)[keyof typeof CONTENT_TAGS];
