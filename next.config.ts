import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/news", destination: "/blog", permanent: true },
      { source: "/news/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/library", destination: "/games#saved-games", permanent: true },
      { source: "/arcade", destination: "/games#browser-arcade", permanent: true },
      { source: "/esports/schedule", destination: "/esports/tournaments#calendar", permanent: true },
      { source: "/esports/leaderboard", destination: "/esports#standings", permanent: true },
    ];
  },
  images: {
    formats: ["image/webp"],
    qualities: [92],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048, 2560, 2880, 3200, 3840],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
