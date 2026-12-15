import createNextIntlPlugin from 'next-intl/plugin';
import fs from 'fs';
import path from 'path';
import type { NextConfig } from 'next';
import { translationPairs } from './src/lib/blogTranslations';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');
const isDev = process.env.NODE_ENV === 'development';

// /en/blog/<fr-slug> → /en/blog/<en-slug>  and  /fr/blog/<en-slug> → /fr/blog/<fr-slug>
const crossLocaleRedirects = translationPairs.flatMap(([fr, en]) => [
  { source: `/en/blog/${fr}`, destination: `/en/blog/${en}`, permanent: true },
  { source: `/fr/blog/${en}`, destination: `/fr/blog/${fr}`, permanent: true },
]);

// FR-only articles (no EN translation) requested under /en/blog/ → /en/blog
const frBlogDir = path.join(process.cwd(), 'content/blog/fr');
const frOnlySlugs = fs.existsSync(frBlogDir)
  ? fs.readdirSync(frBlogDir)
      .filter(f => f.endsWith('.mdx'))
      .map(f => f.replace('.mdx', ''))
      .filter(slug => !translationPairs.some(([fr]) => fr === slug))
  : [];

const frOnlyRedirects = frOnlySlugs.map(slug => ({
  source: `/en/blog/${slug}`,
  destination: '/en/blog',
  permanent: true,
}));

const nextConfig: NextConfig = {
    async redirects() {
        return [
            // 308 permanent redirect for root — always goes to French (default locale)
            { source: '/', destination: '/fr', permanent: true },
            { source: '/fr/blog/cout-site-vitrine-alpes-maritimes', destination: '/fr/blog/cout-site-internet-2026', permanent: true },
            { source: '/ja', destination: '/en', permanent: true },
            { source: '/ja/:path*', destination: '/en/:path*', permanent: true },
            // Cross-locale blog slug redirects (derived from translationPairs)
            ...crossLocaleRedirects,
            // FR-only slugs requested under /en/blog/ → listing page
            ...frOnlyRedirects,
        ];
    },
    async headers() {
        return [
            {
                source: '/:path*.pdf',
                headers: [
                    { key: 'X-Robots-Tag', value: 'noindex' },
                ],
            },
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()' },
                    {
                        key: 'Content-Security-Policy',
                        value: [
                            "default-src 'self'",
                            `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://challenges.cloudflare.com https://app.cal.com https://va.vercel-scripts.com`,
                            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://app.cal.com",
                            "font-src 'self' https://fonts.gstatic.com",
                            "img-src 'self' data: blob: https://cdn.simpleicons.org https://static.vecteezy.com https://cal.com https://app.cal.com https://img.youtube.com https://www.google.com https://www.google.fr",
                            "frame-src https://challenges.cloudflare.com https://www.youtube.com https://cal.com https://app.cal.com",
                            "connect-src 'self' https://www.google-analytics.com https://region1.analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com https://api.cal.com https://app.cal.com https://va.vercel-scripts.com",
                        ].join('; '),
                    },
                ],
            },
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'cdn.simpleicons.org',
            },
            {
                protocol: 'https',
                hostname: 'static.vecteezy.com'
            },
            {
                protocol: 'https',
                hostname: 'img.youtube.com'
            }
        ],
        dangerouslyAllowSVG: true,
        contentSecurityPolicy: "default-src 'self'; img-src * data: blob:;"
    }
};

export default withNextIntl(nextConfig);
