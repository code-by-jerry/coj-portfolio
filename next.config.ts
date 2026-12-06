import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.agent37.app", "*.style.dev", "*.freebuff.site"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/codebyjerry/**",
      },
    ],
  },
};

export default nextConfig;
