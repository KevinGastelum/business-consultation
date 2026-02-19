import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@bookjobs/db", "@bookjobs/shared"],
};

export default nextConfig;
