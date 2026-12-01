/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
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
