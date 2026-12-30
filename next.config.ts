import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Adresse courte à donner aux prospects.
  redirects: async () => [{ source: '/demo', destination: '/sur-mesure#demo', permanent: false }],
}

export default nextConfig
