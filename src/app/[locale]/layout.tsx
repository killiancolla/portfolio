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
import { Analytics } from "@vercel/analytics/next"

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "700"] });

const siteUrl = 'https://www.killian-colla.com';

const titles: Record<string, string> = {
  fr: "Killian Colla – Développeur SaaS & Web Freelance à Nice",
  en: "Killian Colla – Freelance SaaS & Web Developer in Nice",
  ja: "Killian Colla - フリーランスSaaS・ウェブ開発者 | ニース",
};

const descriptions: Record<string, string> = {
  fr: "Développeur SaaS & web freelance basé à Nice. Je crée des plateformes SaaS, sites web et applications sur mesure pour startups et entrepreneurs. Devis gratuit sous 24h.",
  en: "Freelance SaaS & web developer based in Nice, France. I build SaaS platforms, websites and custom web applications for startups and entrepreneurs. Free quote in 24h.",
  ja: "フランス・ニース在住のKillianです。SaaSプラットフォーム、ウェブサイト、カスタムアプリを開発するフリーランス開発者です。",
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
        'x-default': `${siteUrl}/en`,
        'fr': `${siteUrl}/fr`,
        'en': `${siteUrl}/en`,
        'ja': `${siteUrl}/ja`,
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
  ja: "フリーランスSaaS・ウェブ開発者",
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
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        "name": "Killian Colla",
        "url": siteUrl,
        "image": `${siteUrl}/me.webp`,
        "jobTitle": jobTitles[locale] ?? jobTitles['en'],
        "sameAs": [
          "https://github.com/killiancolla",
          "https://www.linkedin.com/in/killian-colla-46b48b207/",
          "https://x.com/_killiandev",
        ],
        "worksFor": {
          "@type": "Organization",
          "name": "Killian Colla Freelance",
        },
        "knowsAbout": ["React", "Next.js", "Node.js", "TypeScript", "JavaScript", "SaaS development"],
        "areaServed": [
          { "@type": "City", "name": "Nice" },
          { "@type": "Country", "name": "France" },
        ],
      },
      {
        "@type": "ProfessionalService",
        "name": "Killian Colla",
        "description": descriptions[locale] ?? descriptions['en'],
        "url": `${siteUrl}/${locale}`,
        "image": `${siteUrl}/me.webp`,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Nice",
          "addressRegion": "Alpes-Maritimes",
          "postalCode": "06000",
          "addressCountry": "FR",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 43.7102,
          "longitude": 7.2620,
        },
        "areaServed": [
          { "@type": "City", "name": "Nice" },
          { "@type": "City", "name": "Cannes" },
          { "@type": "City", "name": "Antibes" },
          { "@type": "City", "name": "Grasse" },
          { "@type": "City", "name": "Menton" },
          { "@type": "City", "name": "Vence" },
          { "@type": "City", "name": "Monaco" },
          { "@type": "AdministrativeArea", "name": "Alpes-Maritimes" },
          { "@type": "Country", "name": "France" },
        ],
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
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Développement SaaS" : "SaaS Development", "url": `${siteUrl}/${locale}/developpement-saas` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Création de site vitrine" : "Showcase Website", "url": `${siteUrl}/${locale}/creation-site-vitrine-nice` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Création de site e-commerce" : "E-commerce Website", "url": `${siteUrl}/${locale}/site-e-commerce-nice` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Application web sur mesure" : "Custom Web Application", "url": `${siteUrl}/${locale}/application-web-sur-mesure` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Refonte et optimisation de site web" : "Website Redesign & Optimization", "url": `${siteUrl}/${locale}/refonte-optimisation-site-web` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": locale === 'fr' ? "Conseil et accompagnement digital" : "Digital Consulting & Advisory", "url": `${siteUrl}/${locale}/conseil-accompagnement-digital` } },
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
            </ClientLayout>
          </NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
