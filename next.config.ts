import type { NextConfig } from "next";

// Static export: the whole site is plain files, so there is no server to attack.
// Security headers for the host live in public/_headers (Cloudflare Pages / Netlify).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { unoptimized: true },
};

export default nextConfig;
