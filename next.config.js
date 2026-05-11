/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Disable file tracing (uses readlink which fails on some Windows drive configs)
  outputFileTracing: false,
  webpack(config) {
    config.resolve.symlinks = false;
    return config;
  },
};

module.exports = nextConfig;
