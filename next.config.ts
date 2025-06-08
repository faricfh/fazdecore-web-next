import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    baseUrl: process.env.BASE_URL,
  }
};

export default nextConfig;
