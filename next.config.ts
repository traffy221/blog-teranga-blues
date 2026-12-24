import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // À garder en phase avec HOTES_OPTIMISES dans components/Cover.tsx
      { protocol: "https", hostname: "traffy221.wordpress.com" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
