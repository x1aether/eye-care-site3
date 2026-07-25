import { setupDevPlatform } from '@cloudflare/next-on-pages/next-dev';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages requires the edge runtime for many features
  typescript: {
    ignoreBuildErrors: true, // Optional: helpful during migration
  },
  eslint: {
    ignoreDuringBuilds: true, // Optional: helpful during migration
  }
};

export default nextConfig;