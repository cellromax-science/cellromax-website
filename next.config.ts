import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/render/image/public/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'www.notion.so',
      },
      {
        protocol: 'https',
        hostname: 'prod-files-secure.s3.us-west-2.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'prod-files-secure.s3.*.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 's3.us-west-2.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'www.cellromax.co.kr',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 85],
  },
  experimental: {
    optimizeCss: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/jsc',
        destination: '/jsc/index.html',
      },
      {
        source: '/book',
        destination: '/book/index.html',
      },
      {
        source: '/bookuni',
        destination: '/bookuni/index.html',
      },
      {
        source: '/cellrokids',
        destination: '/cellrokids/index.html',
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/ttsyrup',
        destination: 'https://ttsyrup-seven.vercel.app/',
        permanent: false,
      },
      {
        source: '/ttsyrup/:path*',
        destination: 'https://ttsyrup-seven.vercel.app/:path*',
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
