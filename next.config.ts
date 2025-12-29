import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  
};
module.exports = {
  experimental: {
    authInterrupts: true,
  },
};



export default nextConfig;
