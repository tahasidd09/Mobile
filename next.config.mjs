/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  output: 'export',

  basePath: '/volt-accessories',

  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
