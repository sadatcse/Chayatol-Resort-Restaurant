/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger runs this app as a plain Node.js process (server.js), not on DigitalOcean App Platform.
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
