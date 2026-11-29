import type { NextConfig } from "next";

// GitHub Pages serves the site from /lovemathagain; Vercel and local dev serve from /.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
