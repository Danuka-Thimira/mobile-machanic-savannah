import type { NextConfig } from 'next';

const envAllowedHosts = [
  process.env.NG_ALLOWED_HOSTS,
  process.env.APP_URL ? new URL(process.env.APP_URL).hostname : undefined,
].filter((h): h is string => Boolean(h));

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  allowedDevOrigins: [
    'localhost',
    '127.0.0.1',
    '**.run.app',
    '**.google.com',
    '**.googlers.com',
    ...envAllowedHosts,
  ],
};

export default nextConfig;
