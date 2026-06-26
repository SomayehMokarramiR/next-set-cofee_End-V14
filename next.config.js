/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
    serverComponentsExternalPackages: ["mongoose"],
    // serverActions: {
    //   bodySizeLimit: "2mb",
    // },
  },
};

module.exports = nextConfig;
