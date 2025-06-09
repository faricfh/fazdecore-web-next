import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL(process.env.BASE_URL + '/**')],
  },
  env: {
    baseUrl: process.env.BASE_URL,
  }
};

export default nextConfig;
