import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "4000", // ✅ must be string
        pathname: "/images/**",
      },
    ],
  },
  reactStrictMode: false,
};

export default nextConfig;
