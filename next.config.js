/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { 
    unoptimized: true,
    domains: ['images.unsplash.com']
  },
  transpilePackages: ['@vapi-ai/web'],
  eslint: {
    ignoreDuringBuilds: true,
  }
};

module.exports = nextConfig;
