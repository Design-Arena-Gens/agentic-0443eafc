/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["html-to-image", "clsx"],
  },
};

export default nextConfig;
