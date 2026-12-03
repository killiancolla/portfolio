import { getBlogPosts } from '@/lib/blog';

const siteUrl = 'https://www.killian-colla.com';

export async function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const posts = getBlogPosts(locale);

  const isFr = locale === 'fr';
  const feedTitle = isFr
    ? 'Blog – Killian Colla, Développeur web freelance à Nice'
    : 'Blog – Killian Colla, Freelance Web Developer in Nice';
  const feedDesc = isFr
    ? 'Articles sur la création de site internet, le SEO local et le développement web à Nice et en Alpes-Maritimes.'
    : 'Articles on website creation, local SEO and web development in Nice and the French Riviera.';
  const feedLink = `${siteUrl}/${locale}/blog`;
  const selfLink = `${siteUrl}/${locale}/rss.xml`;

  const lastBuildDate = posts.length > 0
    ? new Date(posts[0].date).toUTCString()
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const pubDate = new Date(post.date).toUTCString();
      const link = `${siteUrl}/${locale}/blog/${post.slug}`;
      return `    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description><![CDATA[${post.description}]]></description>
      <pubDate>${pubDate}</pubDate>
      <author>contact@killian-colla.com (Killian Colla)</author>
    </item>`;
    })
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${feedTitle}]]></title>
    <link>${feedLink}</link>
    <description><![CDATA[${feedDesc}]]></description>
    <language>${locale === 'fr' ? 'fr-FR' : 'en-US'}</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${selfLink}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=UTF-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
