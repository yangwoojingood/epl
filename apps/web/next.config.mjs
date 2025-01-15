/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@packages/ui',
    '@packages/eslint-config',
    '@packages/typescript-config'
  ],
  images: {
    domains: ['lmatbzoengsatwlzjzsq.supabase.co']
  }
}

export default nextConfig
