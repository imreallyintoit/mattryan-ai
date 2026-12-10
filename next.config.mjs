/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Tripwire, Matt's ZoomInfo GTM.AI Builder Contest entry (December 2026).
      // Temporary redirects so the destination can change without browsers caching it.
      { source: "/tripwire", destination: "https://tripwire-peach.vercel.app", permanent: false },
      { source: "/tripwire/:path*", destination: "https://tripwire-peach.vercel.app/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
