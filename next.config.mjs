/** @type {import('next').NextConfig} */
// Static export for GitHub Pages. Set STATIC_EXPORT=0 to build for a Node host
// (Vercel etc.), which also enables the security headers below and, if you
// restore server-optional/contact-route.ts to app/api/contact/route.ts, the form API.
const staticExport = process.env.STATIC_EXPORT !== "0";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig = {
  poweredByHeader: false,
  trailingSlash: true, // /faq/ -> faq/index.html: deterministic on static hosts
  ...(staticExport
    ? { output: "export", images: { unoptimized: true } }
    : {
        images: { formats: ["image/avif", "image/webp"] },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};
export default nextConfig;
