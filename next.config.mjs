import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();
const isPagesExport = process.env.PAGES_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  ...(isPagesExport
    ? {
        output: 'export',
        basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async rewrites() {
          return [
            {
              source: '/docs/:path*.md',
              destination: '/llms.mdx/docs/:path*.md',
            },
            {
              source: '/docs/:path*.txt',
              destination: '/llms.mdx/docs/:path*.txt',
            },
          ];
        },
      }),
  serverExternalPackages: ['@takumi-rs/core'],
};

export default withMDX(config);
