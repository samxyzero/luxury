import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "i.postimg.cc",
      },
    ],
    formats: ["image/avif", "image/webp"],
    // Uploaded photographs are never edited in place: Cloudinary gives every
    // upload its own URL, and an Unsplash URL names a fixed image. So an
    // optimised copy can be kept for a month rather than the default four
    // hours, and a returning visitor's images come straight from the cache.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Only the widths the layouts ask for, so fewer variants are generated and
    // each one is more likely to be warm.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [96, 160, 256, 384, 480],
    qualities: [60, 75],
  },
  // Long-lived caching for files whose names never change their contents.
  async headers() {
    return [
      {
        source: "/:file(icon.svg|apple-icon.png|favicon.ico)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/uploads/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  // /reviews and /faq were standalone pages before reviews moved onto the
  // homepage and FAQ merged into contact. Redirect rather than 404 so existing
  // links and anything already indexed still lands somewhere useful.
  async redirects() {
    return [
      { source: "/reviews", destination: "/#reviews", permanent: true },
      { source: "/faq", destination: "/contact", permanent: true },
      // "Gallery" renamed to "Projects" — reads as capability rather than a
      // photo dump, which matters more for the trade side of the business.
      { source: "/gallery", destination: "/projects", permanent: true },
    ];
  },
  experimental: {
    serverActions: {
      // Admin image uploads allow 5MB files. The limit applies to the whole
      // multipart body, so leave headroom for boundaries and part headers —
      // otherwise a genuine 5MB file is rejected by the framework before our
      // own (friendlier) size check ever runs.
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
