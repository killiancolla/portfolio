import type { Metadata } from "next";
import ContactClient from "./ContactClient";

const siteUrl = 'https://www.killian-colla.com';

const titles: Record<string, string> = {
  fr: "Contact - Killian Colla | Développeur Web Freelance",
  en: "Contact - Killian Colla | Freelance Web Developer",
};

const descriptions: Record<string, string> = {
  fr: "Contactez Killian Colla, développeur web freelance. Discutons de votre projet web, site vitrine, SaaS ou application sur mesure.",
  en: "Contact Killian Colla, freelance web developer. Let's discuss your web project, showcase site, SaaS or custom application.",
};

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params;

  const title = titles[locale] ?? titles['en'];
  const description = descriptions[locale] ?? descriptions['en'];

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/contact`,
      languages: {
        'x-default': `${siteUrl}/fr/contact`,
        'fr': `${siteUrl}/fr/contact`,
        'en': `${siteUrl}/en/contact`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}/contact`,
      siteName: 'Killian Colla',
      images: [
        {
          url: `${siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'Killian Colla - Freelance Web Developer',
        },
      ],
      locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@_killiandev',
      images: [`${siteUrl}/og-image.png`],
    },
  };
}

export default async function ContactPage(
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/${locale}/contact#webpage`,
    "url": `${siteUrl}/${locale}/contact`,
    "name": isFr ? "Contact – Killian Colla" : "Contact – Killian Colla",
    "dateModified": "2026-12-03",
    "author": { "@id": `${siteUrl}/#person` },
    "inLanguage": isFr ? 'fr-FR' : 'en-US',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
