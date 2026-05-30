import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  reactStrictMode: true,
  async rewrites() {
    return [
      // dashboard
      {
        source: `${process.env.NEXT_PUBLIC_DASHBOARD_BASEPATH}_next`,
        destination: `${process.env.NEXT_PUBLIC_DASHBOARD_BASEPATH}_next`,
      },
      {
        source: `${process.env.NEXT_PUBLIC_DASHBOARD_BASEPATH}:path*`,
        destination: `${process.env.NEXT_PUBLIC_DASHBOARD_BASEPATH}:path*`,
      }
    ];
  },
};

export default nextConfig;
