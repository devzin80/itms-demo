/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true, // Helps catch bugs in development
    swcMinify: true, // Faster minification using SWC
    output: 'standalone', // Required for Docker production builds
    experimental: {
        serverActions: true, // Optional: enable server actions if you need them
    },
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '**' }, // Allow loading remote images
        ],
    },
    eslint: {
        ignoreDuringBuilds: true, // Prevent build failures due to ESLint
    },
}

module.exports = nextConfig
