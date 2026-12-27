import { MetadataRoute } from 'next';
import { projects } from '../../data/projects';
import { getBlogPosts } from '../lib/blog';
import { SITE_DATE_MODIFIED } from '../lib/seo/business';

const siteUrl = 'https://www.killian-colla.com';
const locales = ['fr', 'en'];

// Date of each page's last content change (YYYY-MM-DD). Update it when you edit the page:
// it becomes <lastmod>, which decides what `npm run indexnow` submits after a deploy.
// The homepage uses SITE_DATE_MODIFIED; the blog pages use the articles' own dates.
const serviceLastModified = {
  'creation-landing-page-nice': '2026-12-11',
  'creation-site-vitrine-nice': '2026-12-27',
  'developpement-saas': '2026-12-08',
  'site-e-commerce-nice': '2026-12-11',
  'application-web-sur-mesure': '2026-12-03',
  'refonte-optimisation-site-web': '2026-12-03',
  'conseil-accompagnement-digital': '2026-12-03',
};
const CONTACT_LAST_MODIFIED = '2026-12-03';
const PROJECTS_LAST_MODIFIED = '2026-12-03';
const BLOG_LISTING_LAST_MODIFIED = '2026-12-03';

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: SITE_DATE_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 1.0,
  }));

  const contactPages = locales.map((locale) => ({
    url: `${siteUrl}/${locale}/contact`,
    lastModified: CONTACT_LAST_MODIFIED,
    changeFrequency: 'yearly' as const,
    priority: 0.8,
  }));

  const projectPages = locales.flatMap((locale) =>
    projects.map((project) => ({
      url: `${siteUrl}/${locale}/${project.code}`,
      lastModified: PROJECTS_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))
  );

  const blogListingPages = locales.map((locale) => ({
    url: `${siteUrl}/${locale}/blog`,
    // ISO dates sort chronologically, so the last one is the most recent
    lastModified: [
      BLOG_LISTING_LAST_MODIFIED,
      ...getBlogPosts(locale).map((post) => post.dateModified ?? post.date),
    ].sort().at(-1),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const blogPostPages = locales.flatMap((locale) =>
    getBlogPosts(locale).map((post) => ({
      url: `${siteUrl}/${locale}/blog/${post.slug}`,
      lastModified: new Date(post.dateModified ?? post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  const servicePages = locales.flatMap((locale) =>
    Object.entries(serviceLastModified).map(([slug, lastModified]) => ({
      url: `${siteUrl}/${locale}/${slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: locale === 'fr' ? 0.9 : 0.7,
    }))
  );

  return [...homePages, ...servicePages, ...contactPages, ...projectPages, ...blogListingPages, ...blogPostPages];
}
