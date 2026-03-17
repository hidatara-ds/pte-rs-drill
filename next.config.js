/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Disable linting during production builds to avoid ESLint version conflicts.
    // Run `npm run lint` separately to check for lint errors.
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
