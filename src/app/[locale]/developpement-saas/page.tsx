import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { BUSINESS_PHONE, BUSINESS_AREA_SERVED, BUSINESS_SAME_AS } from '@/lib/seo/business';
import { getBlogPosts } from '@/lib/blog';
import { serviceRelatedSlugs } from '@/lib/relatedArticles';

const siteUrl = 'https://www.killian-colla.com';
const pageSlug = 'developpement-saas';

export async function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const title = isFr
    ? 'Développeur SaaS Freelance à Nice – Killian Colla'
    : 'Freelance SaaS Developer in Nice, France – Killian Colla';
  const description = isFr
    ? 'Développeur SaaS freelance à Nice. MVP, plateformes B2B/B2C, tableaux de bord et intégrations API pour founders et startups. Devis gratuit sous 24h.'
    : 'Freelance SaaS developer in Nice. I build MVPs, B2B/B2C platforms, dashboards and API integrations for founders and startups. Free quote within 24h.';

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/${pageSlug}`,
      languages: {
        'x-default': `${siteUrl}/fr/${pageSlug}`,
        fr: `${siteUrl}/fr/${pageSlug}`,
        en: `${siteUrl}/en/${pageSlug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}/${pageSlug}`,
      siteName: 'Killian Colla',
      images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: title }],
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

export default async function DeveloppementSaasPage(
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const allPosts = getBlogPosts(locale);
  const bySlug = new Map(allPosts.map(p => [p.slug, p]));
  const relatedPosts = (serviceRelatedSlugs[pageSlug]?.[locale as 'fr' | 'en'] ?? [])
    .map(s => bySlug.get(s)).filter(Boolean);

  const faqFr = [
    {
      question: "Quelle est la différence entre un développeur SaaS freelance et une agence ?",
      answer: "Un développeur SaaS freelance travaille directement avec vous, sans intermédiaire. Vous bénéficiez d'une communication directe, d'une meilleure réactivité et de tarifs généralement 30 à 50 % inférieurs à une agence, pour une qualité identique ou supérieure.",
    },
    {
      question: "Combien coûte le développement d'un MVP SaaS freelance ?",
      answer: "Le coût dépend de la complexité. Un MVP SaaS fonctionnel (authentification, paiements Stripe, 3 à 5 fonctionnalités core) est généralement compris entre 3 000 € et 10 000 €. Contactez-moi pour un devis précis selon votre projet.",
    },
    {
      question: "Combien de temps faut-il pour développer un SaaS ?",
      answer: "Un MVP peut être développé en 4 à 12 semaines selon la complexité. Je travaille en sprints courts avec des démos régulières pour garder le projet sur les rails et permettre vos retours à chaque étape.",
    },
    {
      question: "Pouvez-vous reprendre un projet SaaS existant ?",
      answer: "Oui, je peux auditer, refactoriser ou faire évoluer un projet existant. Je réalise généralement un audit technique initial pour évaluer l'état du code avant de m'engager sur un périmètre.",
    },
    {
      question: "Proposez-vous de la maintenance et des évolutions après le lancement ?",
      answer: "Oui. Je propose des contrats de maintenance mensuelle et des forfaits d'évolutions pour les projets nécessitant un accompagnement continu après la mise en production.",
    },
    {
      question: "Êtes-vous basé à Nice ? Peut-on se rencontrer ?",
      answer: "Oui, je suis basé à Nice, dans les Alpes-Maritimes. Je travaille avec des clients de toute la France, à distance ou en présentiel selon vos préférences.",
    },
  ];

  const faqEn = [
    {
      question: "What's the difference between a freelance SaaS developer and an agency?",
      answer: "A freelance SaaS developer works directly with you, without intermediaries. You get direct communication, faster response times, and rates typically 30–50% lower than an agency, with equal or better quality.",
    },
    {
      question: "How much does freelance SaaS development cost?",
      answer: "Cost depends on complexity. A functional SaaS MVP (authentication, Stripe payments, 3–5 core features) typically falls between €3,000 and €10,000. Contact me for an accurate quote based on your specific project.",
    },
    {
      question: "How long does it take to build a SaaS?",
      answer: "An MVP can typically be delivered in 4–12 weeks depending on complexity. I work in short sprints with regular demos to keep the project on track and incorporate your feedback at each step.",
    },
    {
      question: "Can you take over an existing SaaS project?",
      answer: "Yes, I can audit, refactor, or extend an existing project. I typically start with a technical audit to assess the codebase before committing to a scope.",
    },
    {
      question: "Do you offer maintenance and updates after launch?",
      answer: "Yes. I offer monthly maintenance contracts and feature development packages for projects requiring ongoing support after launch.",
    },
    {
      question: "Are you based in Nice? Can we meet in person?",
      answer: "Yes, I'm based in Nice, in the South of France. I work with clients across France, either remotely or in person depending on your preference.",
    },
  ];

  const faq = isFr ? faqFr : faqEn;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "mainEntity": faq.map(({ question, answer }) => ({
          "@type": "Question",
          "name": question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": answer,
          },
        })),
      },
      {
        "@type": "Service",
        "name": isFr ? "Développement SaaS Freelance" : "Freelance SaaS Development",
        "description": isFr
          ? "Conception et développement de plateformes SaaS sur mesure : MVPs, plateformes B2B/B2C, tableaux de bord et intégrations API."
          : "Design and development of custom SaaS platforms: MVPs, B2B/B2C platforms, dashboards and API integrations.",
        "provider": {
          "@type": "Person",
          "name": "Killian Colla",
          "url": siteUrl,
          "telephone": BUSINESS_PHONE,
          "sameAs": BUSINESS_SAME_AS,
        },
        "areaServed": BUSINESS_AREA_SERVED,
        "url": `${siteUrl}/${locale}/${pageSlug}`,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "EUR",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "minPrice": 3000,
            "maxPrice": 10000,
            "priceCurrency": "EUR",
          },
        },
      },
    ],
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${siteUrl}/${locale}/${pageSlug}#webpage`,
          "url": `${siteUrl}/${locale}/${pageSlug}`,
          "name": isFr ? "Développeur SaaS freelance à Nice" : "Freelance SaaS Developer in Nice",
          "dateModified": "2026-12-03",
          "author": { "@id": `${siteUrl}/#person` },
          "inLanguage": locale === 'fr' ? 'fr-FR' : 'en-US',
        }) }}
      />

      {/* Header */}
      <section className="relative overflow-hidden pt-24 pb-12 px-6 border-b border-border">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[250px] bg-primary/8 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[150px] bg-violet-500/5 blur-[80px] rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            {isFr ? "Retour à l'accueil" : 'Back to home'}
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            {isFr
              ? 'Développeur SaaS freelance à Nice'
              : 'Freelance SaaS Developer in Nice'}
          </h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-2xl">
            {isFr
              ? "Killian Colla, développeur SaaS freelance basé à Nice, conçoit et développe des plateformes SaaS sur mesure — MVPs, plateformes B2B/B2C, tableaux de bord — à partir de 3 000 €, avec un premier MVP livrable en 4 à 12 semaines selon la complexité."
              : "Killian Colla, freelance SaaS developer based in Nice, designs and builds custom SaaS platforms — MVPs, B2B/B2C platforms, dashboards — from €3,000, with a first MVP deliverable in 4 to 12 weeks depending on complexity."}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="prose-blog">
          {isFr ? (
            <>
              <h2>Ce que je développe en tant que développeur SaaS freelance</h2>
              <p>
                En tant que <strong>développeur SaaS freelance</strong>, je couvre l&apos;ensemble
                des besoins d&apos;un produit web moderne :
              </p>
              <ul>
                <li>
                  <strong>MVP SaaS</strong> — Première version fonctionnelle de votre produit,
                  mise en production rapidement pour valider votre marché. Authentification,
                  paiements Stripe, fonctionnalités core.
                </li>
                <li>
                  <strong>Plateformes B2B et B2C</strong> — Outils métier, espaces clients,
                  portails fournisseurs, applications de gestion. Développées avec React et
                  Next.js pour des performances maximales.
                </li>
                <li>
                  <strong>Tableaux de bord et analytics</strong> — Interfaces de suivi des
                  données en temps réel, reportings interactifs, visualisations de KPIs.
                </li>
                <li>
                  <strong>Intégrations API</strong> — Connexion à des services tiers (CRM,
                  emailing, webhooks, APIs REST). J&apos;automatise les processus répétitifs
                  pour vous faire gagner du temps.
                </li>
                <li>
                  <strong>IA intégrée</strong> — Intégration d&apos;OpenAI, Anthropic ou
                  modèles open-source pour enrichir vos fonctionnalités : génération de
                  contenu, analyse de données, chatbots, recommandations personnalisées.
                </li>
              </ul>

              <h2>Ma méthode de développement SaaS</h2>
              <p>
                Je travaille en mode <strong>MVP-first</strong> : on définit le périmètre
                minimal viable, on le développe rapidement, on le met en production — puis
                on itère en fonction des retours utilisateurs. Cette approche réduit les
                risques, accélère le time-to-market et préserve votre budget.
              </p>
              <p>Chaque projet suit ces cinq étapes :</p>
              <ol>
                <li>
                  <strong>Cadrage</strong> — définition des user stories, de l&apos;architecture
                  technique et du périmètre MVP
                </li>
                <li>
                  <strong>Design UI/UX</strong> — prototypage des interfaces et validation
                  avec vous avant le développement
                </li>
                <li>
                  <strong>Développement</strong> — sprints courts avec démos régulières et
                  intégration de vos retours à chaque itération
                </li>
                <li>
                  <strong>Déploiement</strong> — mise en production sur Vercel, Railway ou
                  votre infrastructure existante
                </li>
                <li>
                  <strong>Suivi</strong> — maintenance, nouvelles fonctionnalités et support
                  post-lancement
                </li>
              </ol>

              <h2>Stack technique</h2>
              <p>
                Je choisis les technologies les plus adaptées à vos besoins, pas nécessairement
                les plus à la mode. Pour les projets SaaS, j&apos;utilise :
              </p>
              <ul>
                <li>
                  <strong>Frontend</strong> : Next.js, React, TypeScript, Tailwind CSS
                </li>
                <li>
                  <strong>Backend</strong> : Node.js, API REST, tRPC
                </li>
                <li>
                  <strong>Base de données</strong> : PostgreSQL (Neon, Supabase), MongoDB
                </li>
                <li>
                  <strong>Auth</strong> : Clerk, NextAuth, Auth.js
                </li>
                <li>
                  <strong>Paiement</strong> : Stripe (abonnements, one-shot, facturation)
                </li>
                <li>
                  <strong>IA</strong> : OpenAI API, Anthropic Claude API
                </li>
                <li>
                  <strong>Infra</strong> : Vercel, Railway, Docker
                </li>
              </ul>

              <h2>Réalisations</h2>
              <p>
                Voici deux projets développés en freelance qui illustrent mon savoir-faire :
              </p>
              <p>
                <strong>
                  <Link href={`/${locale}/meetsponsors`} className="text-primary underline hover:opacity-80">
                    MeetSponsors — Algorithme IA de mise en relation sponsors / créateurs
                  </Link>
                </strong>{' '}
                — Plateforme qui connecte créateurs de contenu et sponsors grâce à un
                algorithme de recommandation inspiré du fil « For You » des réseaux sociaux.
                L&apos;algorithme analyse les profils, audiences et niches pour proposer des
                correspondances pertinentes entre créateurs et marques. Développé en Python
                avec machine learning et une interface React.
              </p>
              <p>
                <strong>
                  <Link href={`/${locale}/justdubaiconciergerie`} className="text-primary underline hover:opacity-80">
                    Just Dubai Conciergerie — Site web sur mesure Next.js + Sanity
                  </Link>
                </strong>{' '}
                — Site vitrine développé pour une agence de conciergerie de luxe à Dubaï.
                Présentation d&apos;une flotte de voitures et yachts de luxe, prise de contact
                client, et backoffice Sanity permettant à l&apos;équipe de gérer le catalogue
                en toute autonomie. Développé avec Next.js et Sanity CMS.
              </p>

              <h2>Tarifs et modalités d&apos;engagement</h2>
              <p>
                Je travaille au forfait après un appel de cadrage gratuit. Un MVP fonctionnel
                (auth, Stripe, 3–5 fonctionnalités) est généralement compris entre 3 000 € et
                10 000 € selon la complexité.
              </p>
              <p>
                Devis gratuit sous 24h.{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">
                  Contactez-moi pour discuter de votre projet.
                </Link>
              </p>

              <p>
                Voir aussi :{' '}
                <Link href={`/${locale}/application-web-sur-mesure`} className="text-primary underline hover:opacity-80">
                  application web sur mesure
                </Link>{' '}
                (outils internes, espaces clients).
              </p>

              <h2>Questions fréquentes sur le développement SaaS freelance</h2>
              {faqFr.map(({ question, answer }, i) => (
                <div key={i}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </>
          ) : (
            <>
              <h2>What I build as a freelance SaaS developer</h2>
              <p>
                As a <strong>freelance SaaS developer</strong>, I cover the full range of
                modern web product needs:
              </p>
              <ul>
                <li>
                  <strong>SaaS MVPs</strong> — First functional version of your product,
                  shipped quickly to validate your market. Authentication, Stripe payments,
                  core features.
                </li>
                <li>
                  <strong>B2B and B2C platforms</strong> — Business tools, client portals,
                  supplier portals, management applications. Built with React and Next.js for
                  maximum performance.
                </li>
                <li>
                  <strong>Dashboards and analytics</strong> — Real-time data tracking
                  interfaces, interactive reporting, KPI visualizations.
                </li>
                <li>
                  <strong>API integrations</strong> — Connections to third-party services
                  (CRMs, email platforms, webhooks, REST APIs). I automate repetitive
                  processes to save you time.
                </li>
                <li>
                  <strong>AI-powered features</strong> — Integration of OpenAI, Anthropic or
                  open-source models to enhance your product: content generation, data
                  analysis, chatbots, personalized recommendations.
                </li>
              </ul>

              <h2>My SaaS development process</h2>
              <p>
                I work <strong>MVP-first</strong>: define the minimal viable scope, build it
                fast, ship it, then iterate based on user feedback. This approach reduces
                risk, accelerates time-to-market, and preserves your budget.
              </p>
              <ol>
                <li>
                  <strong>Scoping</strong> — user stories, technical architecture, MVP scope
                </li>
                <li>
                  <strong>UI/UX design</strong> — interface prototyping and validation before
                  development
                </li>
                <li>
                  <strong>Development</strong> — short sprints with regular demos and
                  feedback loops
                </li>
                <li>
                  <strong>Deployment</strong> — production launch on Vercel, Railway or your
                  own infrastructure
                </li>
                <li>
                  <strong>Post-launch</strong> — maintenance, new features and ongoing
                  support
                </li>
              </ol>

              <h2>Tech stack</h2>
              <ul>
                <li>
                  <strong>Frontend</strong>: Next.js, React, TypeScript, Tailwind CSS
                </li>
                <li>
                  <strong>Backend</strong>: Node.js, REST APIs, tRPC
                </li>
                <li>
                  <strong>Database</strong>: PostgreSQL (Neon, Supabase), MongoDB
                </li>
                <li>
                  <strong>Auth</strong>: Clerk, NextAuth
                </li>
                <li>
                  <strong>Payments</strong>: Stripe (subscriptions, one-time, billing)
                </li>
                <li>
                  <strong>AI</strong>: OpenAI API, Anthropic Claude API
                </li>
                <li>
                  <strong>Infra</strong>: Vercel, Railway, Docker
                </li>
              </ul>

              <h2>Case studies</h2>
              <p>
                <strong>
                  <Link href={`/${locale}/meetsponsors`} className="text-primary underline hover:opacity-80">
                    MeetSponsors — AI-powered sponsor matching platform
                  </Link>
                </strong>{' '}
                — Platform connecting content creators and sponsors through a recommendation
                algorithm inspired by social media &quot;For You&quot; feeds. The algorithm analyzes
                profiles, audiences and niches to suggest optimal creator–brand matches.
                Built with Python, machine learning, and a React interface.
              </p>
              <p>
                <strong>
                  <Link href={`/${locale}/justdubaiconciergerie`} className="text-primary underline hover:opacity-80">
                    Just Dubai Conciergerie — Custom Next.js + Sanity website
                  </Link>
                </strong>{' '}
                — Showcase website for a luxury concierge agency in Dubai, featuring a fleet
                of premium rental cars and yachts. Clients can browse the catalog and get in
                touch for bookings. The Sanity backoffice lets the team manage content
                independently. Built with Next.js and Sanity CMS.
              </p>

              <h2>Pricing and engagement</h2>
              <p>
                I work on a fixed-price basis after a free scoping call. A functional MVP
                (auth, Stripe, 3–5 features) typically falls between €3,000 and €10,000
                depending on complexity.
              </p>
              <p>
                Free quote within 24h.{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">
                  Contact me to discuss your project.
                </Link>
              </p>

              <p>
                See also:{' '}
                <Link href={`/${locale}/application-web-sur-mesure`} className="text-primary underline hover:opacity-80">
                  custom web applications
                </Link>{' '}
                (internal tools, client portals).
              </p>

              <h2>Frequently asked questions about freelance SaaS development</h2>
              {faqEn.map(({ question, answer }, i) => (
                <div key={i}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </section>

      {/* À lire aussi */}
      {relatedPosts.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 pb-12">
          <h2 className="text-xl font-bold mb-4">{isFr ? 'À lire aussi' : 'Further reading'}</h2>
          <div className="flex flex-col gap-3">
            {relatedPosts.map(post => (
              <a
                key={post!.slug}
                href={`/${locale}/blog/${post!.slug}`}
                className="rounded-sm border border-border bg-card hover:border-primary/50 transition-colors p-4 flex flex-col gap-1"
              >
                <span className="font-semibold text-sm">{post!.title}</span>
                <span className="text-xs text-muted-foreground leading-5">{post!.description}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-sm border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-violet-500/5 p-8">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-3xl rounded-full -z-0" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              {isFr ? 'Votre projet SaaS' : 'Your SaaS project'}
            </p>
            <p className="text-2xl font-bold mb-2">
              {isFr
                ? 'Vous avez une idée de SaaS ?'
                : 'Have a SaaS idea?'}
            </p>
            <p className="text-muted-foreground text-sm mb-6 max-w-md">
              {isFr
                ? 'Je suis développeur SaaS freelance basé à Nice. Discutons de votre projet, devis gratuit sous 24h.'
                : 'Freelance SaaS developer based in Nice, France. Let\'s discuss your project — free quote within 24h.'}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {isFr ? 'Discutons de votre projet' : "Let's discuss your project"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
