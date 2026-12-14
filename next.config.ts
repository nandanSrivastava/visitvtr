import type { NextConfig } from "next";

// Static export: the whole site is plain files, so there is no server to attack.
// Security headers for the host live in public/_headers (Cloudflare Pages / Netlify).

// The site's public address, used in share previews (og:image must be a full URL) and canonical links.
// Order: SITE_URL if set (e.g. your own domain), else the production address Vercel gives the build
// (your custom domain once added there, otherwise the vercel.app one), else a placeholder.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "https://www.example.com")).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  env: { SITE_URL: siteUrl },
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
