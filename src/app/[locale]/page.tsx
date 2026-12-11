import React from "react";
import HomePage from "@/components/HomePage";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Portfolio from "@/components/Portfolio";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF, SITE_DATE_MODIFIED } from "@/lib/seo/business";
import { getBlogPosts } from "@/lib/blog";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const latestPosts = getBlogPosts(locale).slice(0, 3);

  const faqItems = isFr
    ? [
        {
          q: "Quelle différence entre une landing page et un site vitrine ?",
          a: "Une landing page est une page unique avec un seul objectif de conversion (formulaire, appel à l'action). Un site vitrine présente l'ensemble de votre activité sur plusieurs pages (accueil, services, à propos, contact).",
        },
        {
          q: "Combien coûte un site web ?",
          a: "Comptez à partir de 490 € pour une landing page, 690 € pour un site vitrine (jusqu'à 5 pages) et 2 000 € pour une boutique e-commerce. Devis gratuit sous 24h.",
        },
        {
          q: "Quels sont les délais de réalisation ?",
          a: "Une landing page est livrée en 3 à 7 jours ouvrés. 1 semaine pour un site vitrine essentiel, 2 semaines pour un site vitrine complet, selon la disponibilité des contenus.",
        },
        {
          q: "Est-ce que mon site sera bien référencé sur Google ?",
          a: "Oui. Chaque site inclut un SEO technique de base : balises title et meta, structure H1/H2, URL propres, données structurées Schema.org et score PageSpeed supérieur à 90/100.",
        },
        {
          q: "Peut-on connecter la landing page à une campagne Google Ads ?",
          a: "Oui, c'est l'usage principal. Je configure le tag Google Ads et les événements de conversion pour que chaque formulaire soumis ou appel téléphonique remonte dans votre compte.",
        },
      ]
    : [
        {
          q: "What is the difference between a landing page and a showcase website?",
          a: "A landing page is a single page focused on one conversion goal (form, call to action). A showcase website presents your full business across multiple pages (home, services, about, contact).",
        },
        {
          q: "How much does a website cost?",
          a: "Prices start from €490 for a landing page, €690 for a showcase site (up to 5 pages) and €2,000 for an e-commerce store. Free quote within 24h.",
        },
        {
          q: "How long does it take?",
          a: "A landing page is delivered in 3 to 7 business days. 1 week for an essential showcase website, 2 weeks for a complete one, depending on content availability.",
        },
        {
          q: "Will my site rank well on Google?",
          a: "Yes. Every site includes basic technical SEO: title and meta tags, H1/H2 structure, clean URLs, Schema.org structured data, and a PageSpeed score above 90/100.",
        },
        {
          q: "Can the landing page be connected to a Google Ads campaign?",
          a: "Yes, that is the primary use case. I configure the Google Ads tag and conversion events so every form submission or phone call is tracked in your account.",
        },
      ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const services = [
    {
      title: isFr ? 'Landing page' : 'Landing Page',
      price: isFr ? 'À partir de 490 €' : 'From €490',
      desc: isFr
        ? 'Pages haute conversion pour vos campagnes Google Ads, Meta Ads et génération de leads.'
        : 'High-converting pages for Google Ads, Meta Ads and lead generation campaigns.',
      href: `/${locale}/creation-landing-page-nice`,
    },
    {
      title: isFr ? 'Site vitrine' : 'Showcase site',
      price: isFr ? 'À partir de 690 €' : 'From €690',
      desc: isFr
        ? 'Site professionnel, rapide et optimisé SEO pour présenter votre activité locale.'
        : 'Professional, fast and SEO-optimized site to showcase your local business.',
      href: `/${locale}/creation-site-vitrine-nice`,
    },
    {
      title: 'E-commerce',
      price: isFr ? 'À partir de 2 000 €' : 'From €2,000',
      desc: isFr
        ? 'Boutique en ligne sécurisée avec paiement Stripe, gestion des commandes et SEO produits.'
        : 'Secure online store with Stripe payments, order management and product SEO.',
      href: `/${locale}/site-e-commerce-nice`,
    },
  ];

  const steps = isFr
    ? [
        { n: '01', title: 'Appel découverte', desc: '15 min gratuits pour cerner votre projet, vos objectifs et votre budget.' },
        { n: '02', title: 'Devis sous 48 h', desc: 'Proposition détaillée avec périmètre, délais et tarif. Pas de mauvaise surprise.' },
        { n: '03', title: 'Réalisation', desc: 'Conception et développement avec vos retours à chaque étape. Vous restez décisionnaire.' },
        { n: '04', title: 'Mise en ligne + SEO local', desc: 'Votre site est lancé, optimisé pour Google et prêt à convertir vos visiteurs.' },
      ]
    : [
        { n: '01', title: 'Discovery call', desc: 'Free 15-min call to understand your project, goals and budget.' },
        { n: '02', title: 'Quote within 48h', desc: 'Detailed proposal with scope, timeline and pricing. No surprises.' },
        { n: '03', title: 'Build', desc: 'Design and development with your feedback at every step. You stay in control.' },
        { n: '04', title: 'Launch + local SEO', desc: 'Your site goes live, optimized for Google and ready to convert visitors.' },
      ];

  const siteUrl = 'https://www.killian-colla.com';

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/${locale}#webpage`,
    "url": `${siteUrl}/${locale}`,
    "name": isFr
      ? "Killian Colla — Développeur web freelance à Nice"
      : "Killian Colla — Freelance web developer in Nice",
    "dateModified": SITE_DATE_MODIFIED,
    "isPartOf": { "@id": `${siteUrl}/#website` },
    "author": { "@id": `${siteUrl}/#person` },
    "inLanguage": locale === 'fr' ? 'fr-FR' : 'en-US',
  };

  return (
    <div className="flex flex-col justify-center items-center max-w-screen-2xl m-auto w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <HomePage />

      {/* Services — 3 key offers with prices */}
      <section id="services" className="part w-4/5 pt-20 flex flex-col items-center gap-8">
        <div className="text-center mb-2">
          <p className="mb-4 before:content-['\002605'] before:text-[#FB6423] before:mr-2.5 before:text-[15px] before:align-middle">
            {isFr ? 'Services' : 'Services'}
          </p>
          <h2 className="font-bold text-2xl after:content-[''] after:block after:w-10 after:h-0.5 after:bg-[#FB6423] after:relative after:-bottom-1.5 after:ml-auto after:mr-auto">
            {isFr ? 'Ce que je crée pour vous' : 'What I build for you'}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="rounded-sm border border-border hover:border-primary/60 bg-card p-6 flex flex-col gap-3 transition-colors"
            >
              <p className="font-bold text-lg">{s.title}</p>
              <p className="text-2xl font-bold text-primary">{s.price}</p>
              <p className="text-sm text-muted-foreground leading-6">{s.desc}</p>
              <span className="inline-flex items-center gap-1 text-xs text-primary mt-auto pt-2">
                {isFr ? 'En savoir plus' : 'Learn more'}
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
        <Link
          href={`/${locale}/booking`}
          className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
        >
          {isFr ? 'Réserver un appel découverte' : 'Book a discovery call'}
        </Link>
      </section>

      {/* Portfolio / Projects */}
      <Projects />

      {/* Process — 4 steps */}
      <section className="w-4/5 pt-20 flex flex-col items-center gap-8">
        <div className="text-center mb-2">
          <p className="mb-4 before:content-['\002605'] before:text-[#FB6423] before:mr-2.5 before:text-[15px] before:align-middle">
            {isFr ? 'Comment ça marche' : 'How it works'}
          </p>
          <h2 className="font-bold text-2xl after:content-[''] after:block after:w-10 after:h-0.5 after:bg-[#FB6423] after:relative after:-bottom-1.5 after:ml-auto after:mr-auto">
            {isFr ? '4 étapes pour lancer votre projet' : '4 steps to launch your project'}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {steps.map((s) => (
            <div key={s.n} className="border border-border rounded-sm bg-card p-6 flex flex-col gap-3">
              <span className="text-3xl font-bold text-primary/30">{s.n}</span>
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm text-muted-foreground leading-6">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="w-4/5 pt-20 flex flex-col items-center gap-8">
        <div className="text-center mb-2">
          <p className="mb-4 before:content-['\002605'] before:text-[#FB6423] before:mr-2.5 before:text-[15px] before:align-middle">
            FAQ
          </p>
          <h2 className="font-bold text-2xl after:content-[''] after:block after:w-10 after:h-0.5 after:bg-[#FB6423] after:relative after:-bottom-1.5 after:ml-auto after:mr-auto">
            {isFr ? 'Questions fréquentes' : 'Frequently asked questions'}
          </h2>
        </div>
        <div className="w-full flex flex-col gap-3">
          {faqItems.map((item, i) => (
            <details key={i} className="border border-border rounded-sm bg-card p-6 group open:border-primary/40">
              <summary className="font-semibold cursor-pointer list-none flex justify-between items-center gap-4">
                <span>{item.q}</span>
                <span className="text-primary shrink-0 text-lg leading-none">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-7">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Derniers articles */}
      {latestPosts.length > 0 && (
        <section className="w-4/5 pt-20 flex flex-col items-center gap-8">
          <div className="text-center mb-2">
            <p className="mb-4 before:content-['\002605'] before:text-[#FB6423] before:mr-2.5 before:text-[15px] before:align-middle">
              Blog
            </p>
            <h2 className="font-bold text-2xl after:content-[''] after:block after:w-10 after:h-0.5 after:bg-[#FB6423] after:relative after:-bottom-1.5 after:ml-auto after:mr-auto">
              {isFr ? 'Derniers articles' : 'Latest articles'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {latestPosts.map(post => (
              <a
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="rounded-sm border border-border hover:border-primary/60 bg-card p-6 flex flex-col gap-3 transition-colors"
              >
                <p className="font-semibold text-sm leading-5">{post.title}</p>
                <p className="text-xs text-muted-foreground leading-5 flex-1">{post.description}</p>
                <span className="inline-flex items-center gap-1 text-xs text-primary mt-auto pt-2">
                  {isFr ? "Lire l'article" : 'Read article'}
                  <ArrowRight className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
          <a
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
          >
            {isFr ? 'Voir tous les articles' : 'View all articles'}
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>
      )}

      {/* Final CTA */}
      <section className="w-4/5 pt-20 pb-10 flex flex-col items-center">
        <div className="relative overflow-hidden rounded-sm border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-violet-500/5 p-8 w-full">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-3xl rounded-full" />
          <div className="relative text-center flex flex-col items-center gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {isFr ? 'Votre projet' : 'Your project'}
            </p>
            <h2 className="text-2xl font-bold">
              {isFr ? 'Prêt à lancer votre site ?' : 'Ready to launch your site?'}
            </h2>
            <p className="text-muted-foreground text-sm max-w-md">
              {isFr
                ? 'Développeur web freelance à Nice. Devis gratuit sous 24h.'
                : 'Freelance web developer in Nice. Free quote within 24h.'}
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {isFr ? 'Contactez-moi' : 'Contact me'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/${locale}/booking`}
                className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
              >
                {isFr ? 'Prendre rendez-vous' : 'Book a meeting'}
              </Link>
              <a
                href={BUSINESS_PHONE_HREF}
                className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
              >
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* À propos / Compétences / Expériences / Formations */}
      <About />
      <Skills />
      <Portfolio />
    </div>
  );
}
