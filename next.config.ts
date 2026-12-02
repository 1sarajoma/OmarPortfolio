import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the local network (e.g. a phone) load dev-mode scripts.
  // Development only — has no effect on production builds.
  allowedDevOrigins: ["192.168.68.111"],
};

export default nextConfig;
