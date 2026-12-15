import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones and other computers on your network use the dev server (npm run dev).
  // Without this, Next.js blocks the page's scripts and nothing interactive works. Dev only.
  allowedDevOrigins: ["192.168.10.86", "192.168.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    // Steed Art's project photos are served from their Cloudinary account.
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/jtuehjzg/**" },
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/w85d78yk/**" },
    ],
  },
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  // Security headers on every response.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // HTTPS only, for two years, including subdomains.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // Browsers must not guess file types.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Other sites can't put this site in a frame (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          // Send only the domain, not full URLs, when visitors click away.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // The site never needs these device features.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  // Moved pages. Permanent redirects keep old links and search rankings working.
  async redirects() {
    return [
      { source: "/case-studies", destination: "/results", permanent: true },
      { source: "/case-studies/:slug", destination: "/results/:slug", permanent: true },
      // The contact form was replaced by the booking calendar.
      { source: "/contact", destination: "/#book", permanent: true },
      // Organic social is no longer offered.
      { source: "/services/organic-social", destination: "/services", permanent: true },
    ];
  },
};

export default nextConfig;
