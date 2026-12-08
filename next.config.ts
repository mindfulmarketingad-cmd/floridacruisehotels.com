import type { NextConfig } from "next";

/**
 * Content-Security-Policy.
 * AdSense, Stay22 embeds, and Viator are explicitly allowed.
 * `*.google.com` does not match the apex or googlesyndication.com, so those
 * hosts are listed on their own.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' mailto:",
  [
    "script-src 'self' 'unsafe-inline'",
    "https://pagead2.googlesyndication.com",
    "https://adservice.google.com",
    "https://www.google.com",
    "https://google.com",
    "https://*.google.com",
    "https://www.gstatic.com",
    "https://*.gstatic.com",
    "https://*.googlesyndication.com",
    "https://googleads.g.doubleclick.net",
    "https://tpc.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://www.googleadservices.com",
    "https://*.googleadservices.com",
    "https://*.adtrafficquality.google",
    "https://www.stay22.com",
    "https://*.stay22.com",
    "https://www.viator.com",
    "https://*.viator.com",
  ].join(" "),
  "style-src 'self' 'unsafe-inline' https://www.gstatic.com https://*.gstatic.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com https://*.gstatic.com",
  [
    "frame-src",
    "https://www.stay22.com",
    "https://*.stay22.com",
    "https://pagead2.googlesyndication.com",
    "https://tpc.googlesyndication.com",
    "https://googleads.g.doubleclick.net",
    "https://*.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://www.google.com",
    "https://*.google.com",
    "https://adservice.google.com",
    "https://www.viator.com",
    "https://*.viator.com",
  ].join(" "),
  [
    "connect-src 'self'",
    "https://pagead2.googlesyndication.com",
    "https://adservice.google.com",
    "https://googleads.g.doubleclick.net",
    "https://tpc.googlesyndication.com",
    "https://*.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://www.google.com",
    "https://*.google.com",
    "https://www.gstatic.com",
    "https://*.gstatic.com",
    "https://www.googleadservices.com",
    "https://*.googleadservices.com",
    "https://*.adtrafficquality.google",
    "https://www.stay22.com",
    "https://*.stay22.com",
    "https://www.viator.com",
    "https://*.viator.com",
  ].join(" "),
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "media.tacdn.com" },
      { protocol: "https", hostname: "media-cdn.tripadvisor.com" },
      { protocol: "https", hostname: "hare-media-cdn.tripadvisor.com" },
      { protocol: "https", hostname: "dynamic-media-cdn.tripadvisor.com" },
      { protocol: "https", hostname: "media.viator.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
