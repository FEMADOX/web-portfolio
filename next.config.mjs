/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'giancarlos-portfolio\\.vercel\\.app' }],
        destination: 'https://giancarlos.is-a.dev/:path*',
        permanent: true
      },
      {
        source: '/favicon.ico',
        destination: '/favicon-black.svg',
        permanent: false
      }
    ]
  },
  experimental: {
    useTypeScriptCli: true
  },
  typescript: {
    ignoreBuildErrors: true
  },
  images: {
    unoptimized: true
  },
  cacheComponents: true
}

export default nextConfig
