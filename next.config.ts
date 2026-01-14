import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],
    localPatterns: [
      {
        pathname: '/api/**',
      },
      {
        pathname: '/Assets/**',
      },
      {
        pathname: '/uploads/**',
      },
    ],
  },
};

export default nextConfig;
