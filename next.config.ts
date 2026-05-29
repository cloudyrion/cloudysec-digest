import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // The reader bundle is overwritten in place every publish. Tell the
        // browser/CDN to revalidate it on every request so a new edition is
        // picked up immediately instead of being shadowed by a stale copy.
        source: "/data/latest.json",
        headers: [
          { key: "Cache-Control", value: "no-cache, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
