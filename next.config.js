/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local runs: skip the optimizer. Its cache in .next/cache/images gets
    // corrupted by macOS ._ files on the external (exFAT) drive. Vercel still optimizes.
    unoptimized: !process.env.VERCEL,
  },
}

module.exports = nextConfig
