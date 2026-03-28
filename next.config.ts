import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  async redirects() {
    return [
      // Twitter OOH consolidation
      { source: '/work/me-on-twitter', destination: '/work/twitter-ooh-takeovers-and-activations', permanent: true },
      { source: '/work/twitter-is', destination: '/work/twitter-ooh-takeovers-and-activations', permanent: true },
      { source: '/work/pride-nyc-dooh', destination: '/work/twitter-ooh-takeovers-and-activations', permanent: true },
      // Chevron consolidation
      { source: '/work/chevron-tv', destination: '/work/chevron-broadcast-and-digital', permanent: true },
      { source: '/work/chevron-canada-town-pantry', destination: '/work/chevron-broadcast-and-digital', permanent: true },
      { source: '/work/chevron-home-team-sports', destination: '/work/chevron-broadcast-and-digital', permanent: true },
      { source: '/work/texaco-brand-banners', destination: '/work/chevron-broadcast-and-digital', permanent: true },
      // Spaces + Communities consolidation
      { source: '/work/spaces-launch-video', destination: '/work/twitter-spaces-and-communities-product-launches', permanent: true },
      { source: '/work/communities-launch-video', destination: '/work/twitter-spaces-and-communities-product-launches', permanent: true },
      // Blue Diamond consolidation
      { source: '/work/blue-diamond-homepage-animation', destination: '/work/blue-diamond-web', permanent: true },
      { source: '/work/blue-diamond-olympic-sponsorship', destination: '/work/blue-diamond-web', permanent: true },
      { source: '/work/recipes-made-breezy', destination: '/work/blue-diamond-social', permanent: true },
      { source: '/work/music-of-breezeville-bandcamp', destination: '/work/blue-diamond-social', permanent: true },
      // Removed projects
      { source: '/work/twitter-awards', destination: '/work', permanent: true },
      // Resume → About (per spec)
      { source: '/resume', destination: '/about', permanent: true },
    ]
  },
}

export default nextConfig
