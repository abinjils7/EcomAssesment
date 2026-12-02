/** @type {import('next').NextConfig} */
const configuredBackend = process.env.API_BACKEND_URL?.trim().replace(/\/+$/, "");
const renderApiOrigin = configuredBackend
  ? /^https?:\/\//i.test(configuredBackend)
    ? configuredBackend
    : `https://${configuredBackend}`
  : undefined;

const nextConfig = {
  // In the Vercel deployment, send API requests to the Render-hosted app.
  // Keeping the browser on the Vercel origin also keeps the existing /api
  // client URLs and auth cookies same-origin.
  async rewrites() {
    if (!renderApiOrigin) return [];

    return {
      beforeFiles: [
        {
          source: "/api/:path*",
          destination: `${renderApiOrigin}/api/:path*`,
        },
      ],
    };
  },
};
export default nextConfig;
