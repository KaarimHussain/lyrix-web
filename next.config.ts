import type { NextConfig } from "next";

// Login, register and the dashboard live in lyrix-cloud (app.lyrix.com).
const appUrl = process.env.LYRIX_APP_URL ?? "http://localhost:3001";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email", "/dashboard", "/dashboard/:path*"].map((source) => ({
      source,
      destination: `${appUrl}${source}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
