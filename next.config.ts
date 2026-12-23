import type { NextConfig } from "next";

// Site 100 % statique (dossier out/), servi par le Worker Cloudflare (wrangler.jsonc).
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
