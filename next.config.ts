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
  // Don't write AGENTS.md (AI-assistant notes) into the project, and don't check npm for
  // upgrades during builds: the site needs neither, and builds stay offline.
  agentRules: false,
  // Hide the "N" badge Next.js shows in the corner during `bun run dev` (never on the live site).
  devIndicators: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
