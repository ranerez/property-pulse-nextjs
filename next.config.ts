import type { NextConfig } from 'next';

// Vercel provides its production domain (without the protocol) at build time.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : (process.env.NEXT_PUBLIC_DOMAIN ?? 'http://localhost:3000');

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    SITE_URL: siteUrl,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '**',
      },
    ],
  },
  experimental: {
    agentFeedback: true,
    agentUpgrade: 'security',
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
