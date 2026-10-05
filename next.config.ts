import type { NextConfig } from 'next';

// D-06 et D-10 : le jeu est un site statique. `next build` écrit tout dans out/.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
