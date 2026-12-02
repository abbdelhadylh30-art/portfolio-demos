import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  // Serve the IronX gym static export (public/ironx-gym/) at a clean URL —
  // directory URLs don't resolve index.html in Next, so rewrite it explicitly.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/ironx-gym", destination: "/ironx-gym/index.html" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
