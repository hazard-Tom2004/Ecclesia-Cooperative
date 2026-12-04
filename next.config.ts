import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/services", destination: "/about#what-we-do", permanent: true },
      { source: "/activities", destination: "/about#activities", permanent: true },
    ];
  },
};

export default nextConfig;
