import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Lets a check build go to its own folder (NEXT_DIST_DIR=.next-verify)
     so it never overwrites the .next folder a running dev server uses. */
  distDir: process.env.NEXT_DIST_DIR || ".next",
  /* Does not tell visitors which framework runs the site. */
  poweredByHeader: false,
  /* Safety headers on every response: no guessing of file types, the site
     cannot be shown inside another site's frame, other sites only see the
     domain they came from, and the page never asks for camera, microphone
     or location. (Vercel adds the HTTPS-only header itself.) */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      /* The form endpoint is never a page: keep it out of search results. */
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  /**
   * The site used to be four separate pages under /page/*. They are now
   * five sections on one page, so those URLs redirect to the matching
   * anchor rather than 404 — anything already linking or ranking for
   * them keeps working, and 308 tells search engines the move is
   * permanent so the ranking transfers instead of being dropped.
   *
   * Order matters: Next matches these top down, so the catch-all has
   * to come last or it would swallow the four specific routes.
   */
  async redirects() {
    return [
      { source: "/page/services", destination: "/#services", permanent: true },
      { source: "/page/work", destination: "/#work", permanent: true },
      { source: "/page/resume", destination: "/#resume", permanent: true },
      { source: "/page/contact", destination: "/#contact", permanent: true },
      /* Nexr was taken off the site (owner, 2026-12-12). */
      { source: "/work/nexr", destination: "/work", permanent: true },
      { source: "/page", destination: "/", permanent: true },
      { source: "/page/:path*", destination: "/", permanent: true },
      /* The North design lived at /portfolio-2 while the old layout held
         the root. It IS the root now, so the old paths follow it — the
         sub-pages map one-to-one (/portfolio-2/about → /about). */
      { source: "/portfolio-2", destination: "/", permanent: true },
      { source: "/portfolio-2/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
