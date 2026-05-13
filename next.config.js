/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // static export → Cloudflare Pages / GitHub Pages
  trailingSlash: true,
  images: {
    unoptimized: true, // required for static export
  },
};

module.exports = nextConfig;
