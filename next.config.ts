import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    const INDEXABLE = process.env.INDEXABLE === "true";
    const globalRobots = INDEXABLE ? "all" : "noindex, nofollow";

    return [
      // Global header rule — applies to every page & asset
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: globalRobots }],
      },

      // Always exclude the vCard API route from indexing
      {
        source: "/api/vcard",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/services/network-assessment",
        destination: "/services/network-maintenance-support",
        permanent: true,
      },
      {
        source: "/services/network-troubleshooting",
        destination: "/services/network-maintenance-support",
        permanent: true,
      },
      {
        source: "/services/network-installation",
        destination: "/services/network-design-implementation",
        permanent: true,
      },
      {
        source: "/services/guest-wifi-pos",
        destination: "/services/network-design-implementation",
        permanent: true,
      },
      {
        source: "/request-help",
        destination: "/contact?intent=general",
        permanent: true,
      },
      {
        source: "/bcard",
        destination:
          "/?utm_source=bcard&utm_medium=qr&utm_campaign=offline",
        permanent: false, // 307 redirect (recommended)
      },
    ];
  },
};

export default nextConfig;
