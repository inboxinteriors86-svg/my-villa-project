/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  eslint: {
    // Ye build ke waqt errors ko ignore karega
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig