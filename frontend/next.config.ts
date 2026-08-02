import type { NextConfig } from "next";

const apiUrl = process.env.API_URL || "http://localhost:5000";

const nextConfig: NextConfig = {
  turbopack: {
    // This repository has a separate root lockfile; keep module resolution
    // scoped to the frontend project.
    root: __dirname,
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "drive.google.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
