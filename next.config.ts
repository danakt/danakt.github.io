import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // Every page is exported as <path>/index.html, so /en/ and /en/misc/ can live side by side
  trailingSlash: true,
};

export default nextConfig;
