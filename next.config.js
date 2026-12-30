/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The product list now lives on /shop. ?categoryId= is carried over.
    return [{ source: '/products', destination: '/shop', permanent: false }]
  },
}

module.exports = nextConfig
