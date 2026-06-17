/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
    unoptimized: false,
  },
  experimental: {
    optimizeCss: true,
  },
  output: 'standalone',
};

module.exports = nextConfig;
