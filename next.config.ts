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
        pathname: '/api/driver/documents/view',
        search: '?id=*',
      },
      {
        pathname: '/Assets/**',
        search: '',
      },
      {
        pathname: '/uploads/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
