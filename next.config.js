/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['s3.us-west-2.amazonaws.com','prod-files-secure.s3.us-west-2.amazonaws.com','images.unsplash.com','media0.giphy.com'],
  },
}

module.exports = nextConfig
