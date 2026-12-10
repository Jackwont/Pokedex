/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: false,
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
