import type { Metadata } from "next";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import ClientLayout from "@/components/ClientLayout";
import NavBar from "@/components/NavBar";
import { Poppins } from "next/font/google";
import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google'
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { Analytics } from "@vercel/analytics/next"
import { BUSINESS_PHONE, BUSINESS_AREA_SERVED, BUSINESS_SAME_AS, SITE_DATE_MODIFIED } from "@/lib/seo/business";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  adjustFontFallback: true,
});

const siteUrl = 'https://www.killian-colla.com';

const titles: Record<string, string> = {
  fr: "Développeur web freelance Nice – Sites & SEO | Killian Colla",
  en: "Freelance Web Developer Nice – Sites & SEO | Killian Colla",
};

const descriptions: Record<string, string> = {
  fr: "Développeur web freelance à Nice : landing pages, sites vitrines et e-commerce optimisés SEO pour TPE et indépendants. Devis gratuit sous 24h.",
  en: "Freelance web developer in Nice, France — landing pages, showcase sites and e-commerce optimized for local SEO. Free quote within 24h.",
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
      canonical: `${siteUrl}/${locale}`,
      languages: {
        'x-default': `${siteUrl}/fr`,
        'fr': `${siteUrl}/fr`,
        'en': `${siteUrl}/en`,
      },
      types: {
        'application/rss+xml': `${siteUrl}/${locale}/rss.xml`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}`,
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

const jobTitles: Record<string, string> = {
  fr: "Développeur SaaS & Web Freelance",
  en: "Freelance SaaS & Web Developer",
};

export default async function LocaleLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { children } = props;

  const { locale } = await props.params;
  const messages = await getMessages({ locale });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        "url": siteUrl,
        "name": "Killian Colla",
        "inLanguage": locale === 'fr' ? 'fr-FR' : 'en-US',
        "publisher": { "@id": `${siteUrl}/#person` },
        "dateModified": SITE_DATE_MODIFIED,
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        "name": "Killian Colla",
        "url": siteUrl,
        "image": `${siteUrl}/me.webp`,
        "jobTitle": jobTitles[locale] ?? jobTitles['en'],
        "telephone": BUSINESS_PHONE,
        "sameAs": [
          "https://github.com/killiancolla",
          ...BUSINESS_SAME_AS,
        ],
        "worksFor": {
          "@type": "Organization",
          "name": "Killian Colla Freelance",
        },
        "knowsAbout": ["React", "Next.js", "Node.js", "TypeScript", "JavaScript", "SaaS development"],
        "areaServed": BUSINESS_AREA_SERVED,
      },
      {
        "@type": "ProfessionalService",
        "name": "Killian Colla",
        "description": descriptions[locale] ?? descriptions['en'],
        "url": `${siteUrl}/${locale}`,
        "image": `${siteUrl}/me.webp`,
        "telephone": BUSINESS_PHONE,
        "areaServed": BUSINESS_AREA_SERVED,
        "sameAs": BUSINESS_SAME_AS,
        "employee": {
          "@type": "Person",
          "@id": `${siteUrl}/#person`,
          "name": "Killian Colla",
        },
        "founder": {
          "@type": "Person",
          "@id": `${siteUrl}/#person`,
          "name": "Killian Colla",
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": jobTitles[locale] ?? jobTitles['en'],
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Création de landing page" : "Landing Page Creation", "url": `${siteUrl}/${locale}/creation-landing-page-nice` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Création de site vitrine" : "Showcase Website", "url": `${siteUrl}/${locale}/creation-site-vitrine-nice` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Création de site e-commerce" : "E-commerce Website", "url": `${siteUrl}/${locale}/site-e-commerce-nice` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Refonte et optimisation de site web" : "Website Redesign & Optimization", "url": `${siteUrl}/${locale}/refonte-optimisation-site-web` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Conseil et accompagnement digital" : "Digital Consulting & Advisory", "url": `${siteUrl}/${locale}/conseil-accompagnement-digital` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Développement SaaS" : "SaaS Development", "url": `${siteUrl}/${locale}/developpement-saas` } },
          ],
        },
      },
    ],
  };

  return (
    <html lang={locale} className="dark" style={{ colorScheme: "dark" }}>
      <GoogleTagManager gtmId="GTM-52DG8CCK" />
      <GoogleAnalytics gaId="G-LDVMHZZR03" />

      <body className={`${poppins.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider messages={messages}>
            <ClientLayout>
              <NavBar />
              {children}
              <Footer />
              <StickyMobileCTA />
            </ClientLayout>
          </NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
