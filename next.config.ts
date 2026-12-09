import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  async redirects() {
    return [
      { source: "/plants", destination: "/catalog", permanent: true },
      { source: "/shop", destination: "/catalog", permanent: true },
      { source: "/gardens", destination: "/landscaping-services", permanent: true },
      { source: "/services", destination: "/landscaping-services", permanent: true },
      { source: "/price-list", destination: "/wholesale-price-list", permanent: true },
      { source: "/calculator", destination: "/bulk-quote-calculator", permanent: true },
      {
        source: "/vizag",
        destination: "/city/best-gardens-plant-nursery-visakhapatnam-vizag",
        permanent: true,
      },
      {
        source: "/visakhapatnam",
        destination: "/city/best-gardens-plant-nursery-visakhapatnam-vizag",
        permanent: true,
      },
      {
        source: "/vijayawada",
        destination: "/city/best-gardens-plant-nursery-vijayawada",
        permanent: true,
      },
      {
        source: "/rajahmundry",
        destination: "/city/plant-nursery-gardens-rajahmundry-kadiyam",
        permanent: true,
      },
      {
        source: "/kadiyam",
        destination: "/city/plant-nursery-gardens-rajahmundry-kadiyam",
        permanent: true,
      },
      {
        source: "/kakinada",
        destination: "/city/plant-nursery-gardens-kakinada",
        permanent: true,
      },
      {
        source: "/guntur",
        destination: "/city/plant-nursery-gardens-guntur-amaravati",
        permanent: true,
      },
      {
        source: "/hyderabad",
        destination: "/city/wholesale-plants-supplier-hyderabad",
        permanent: true,
      },
      {
        source: "/bangalore",
        destination: "/city/wholesale-plants-supplier-bangalore",
        permanent: true,
      },
      {
        source: "/bengaluru",
        destination: "/city/wholesale-plants-supplier-bangalore",
        permanent: true,
      },
      {
        source: "/chennai",
        destination: "/city/wholesale-plants-supplier-chennai",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
