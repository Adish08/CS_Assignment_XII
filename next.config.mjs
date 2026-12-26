/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/api/download": ["./assignments/**/*.pdf"],
  },
}

export default nextConfig
