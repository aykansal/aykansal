import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Report-only: violations show in the browser console but nothing is blocked.
// Pages are static, so inline scripts cannot carry nonces and need 'unsafe-inline'.
const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://*.posthog.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https://cdn.hashnode.com https://media.giphy.com https://*.posthog.com",
    "font-src 'self' data:",
    "connect-src 'self' https://*.posthog.com",
    "worker-src 'self' blob: data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
].join("; ");

const securityHeaders = [
    { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
    images: {
        formats: ["image/avif", "image/webp"],
    },
    compress: true,
    poweredByHeader: false,
    async headers() {
        return [{ source: "/(.*)", headers: securityHeaders }];
    },
};

export default nextConfig;
