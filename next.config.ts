import type { NextConfig } from "next";
import { realSpielPreviewOrigin } from "./lib/customers/real-spiel-preview-origin";

const nextConfig: NextConfig = {
  assetPrefix: realSpielPreviewOrigin || undefined,
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
