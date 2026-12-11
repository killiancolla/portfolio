import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, Calendar, Phone } from 'lucide-react';
import { BUSINESS_PHONE, BUSINESS_AREA_SERVED, BUSINESS_SAME_AS, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from '@/lib/seo/business';
import GoogleReviews from '@/components/GoogleReviews';
import { projects } from '../../../../data/projects';
import { getBlogPosts } from '@/lib/blog';
import { serviceRelatedSlugs } from '@/lib/relatedArticles';

const siteUrl = 'https://www.killian-colla.com';
const pageSlug = 'creation-landing-page-nice';

export async function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const title = isFr
    ? 'Création de landing page à Nice – Freelance | Killian Colla'
    : 'Landing Page Creation in Nice – Freelance | Killian Colla';
  const description = isFr
    ? 'Création de landing page à Nice. Pages haute conversion pour Google Ads, Meta Ads et génération de leads. Design, SEO et tracking GA4. Devis sous 24h.'
    : 'Landing page creation in Nice. High-converting pages for Google Ads and Meta Ads campaigns. Design, SEO and GA4 tracking included. Free quote within 24h.';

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

export default async function CreationLandingPageNicePage(
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const allPosts = getBlogPosts(locale);
  const bySlug = new Map(allPosts.map(p => [p.slug, p]));
  const relatedPosts = (serviceRelatedSlugs[pageSlug]?.[locale as 'fr' | 'en'] ?? [])
    .map(s => bySlug.get(s)).filter(Boolean);

  const faqItems = isFr
    ? [
        { q: "Quelle est la différence entre une landing page et un site vitrine ?", a: "Un site vitrine présente l'ensemble de votre activité (plusieurs pages : accueil, services, à propos, contact). Une landing page est une page unique avec un seul objectif : convertir le visiteur. Pas de menu de navigation, pas de liens parasites — juste votre offre et un appel à l'action." },
        { q: "Peut-on connecter la landing page à une campagne Google Ads ?", a: "Oui, c'est l'usage principal. Je configure le tag Google Ads et les événements de conversion pour que chaque formulaire soumis ou appel téléphonique remonte dans votre compte Google Ads. Vous pouvez ainsi calculer votre coût par lead et optimiser vos enchères." },
        { q: "Est-ce qu'une landing page est indexée sur Google ?", a: "Une landing page peut être indexée si elle répond à une intention de recherche. Je l'optimise avec les balises SEO de base. Si votre objectif est uniquement publicitaire, vous pouvez aussi choisir de la désindexer (noindex) pour ne pas diluer votre budget." },
        { q: "Combien de temps faut-il pour créer une landing page ?", a: "En général 3 à 7 jours ouvrés après validation du devis, selon la complexité du design et la disponibilité des contenus (textes, photos). Pour les projets urgents (campagne à lancer rapidement), contactez-moi directement." },
        { q: "Peut-on faire des tests A/B sur la landing page ?", a: "Oui. Sur demande, je peux créer deux versions de votre page (variante A et variante B) avec des accroches ou des CTA différents, puis configurer un test A/B via Google Optimize ou une solution équivalente pour identifier la version la plus performante." },
        { q: "La landing page est-elle hébergée par vous ou livrable ?", a: "Les deux options sont possibles. Je peux héberger la page sur mon infrastructure (Vercel) avec votre domaine ou sous-domaine, ou vous livrer le code source pour l'intégrer dans votre environnement existant." },
      ]
    : [
        { q: "What is the difference between a landing page and a showcase website?", a: "A showcase website presents your entire business across multiple pages (home, services, about, contact). A landing page is a single page with one goal: converting the visitor. No navigation menu, no distracting links — just your offer and a call to action." },
        { q: "Can the landing page be connected to a Google Ads campaign?", a: "Yes, that's the primary use case. I configure the Google Ads tag and conversion events so every form submission or phone call is tracked in your Google Ads account. This lets you calculate your cost per lead and optimize your bids." },
        { q: "Will the landing page be indexed by Google?", a: "A landing page can be indexed if it targets a relevant search intent. I optimize it with basic SEO tags. If your goal is purely paid advertising, you can also choose to noindex it to keep your budget focused." },
        { q: "How long does it take to build a landing page?", a: "Generally 3 to 7 business days after quote approval, depending on design complexity and content availability. For urgent projects (campaign launching soon), contact me directly." },
        { q: "Can we run A/B tests on the landing page?", a: "Yes. On request, I can create two versions of your page (variant A and variant B) with different headlines or CTAs, then configure an A/B test via Google Optimize or an equivalent tool to identify the best-performing version." },
        { q: "Is the landing page hosted by you or delivered as code?", a: "Both options are available. I can host the page on my infrastructure (Vercel) with your domain or subdomain, or deliver the source code for you to integrate into your existing environment." },
      ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a },
    })),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Killian Colla – Développeur Web Freelance",
    "description": isFr
      ? "Création de landing pages à Nice et sur la Côte d'Azur pour TPE, artisans, coaches et indépendants. Pages haute conversion pour campagnes publicitaires et génération de leads."
      : "Landing page creation in Nice and on the French Riviera for local businesses and freelancers. High-converting pages for ad campaigns and lead generation.",
    "url": `${siteUrl}/${locale}/${pageSlug}`,
    "image": `${siteUrl}/og-image.png`,
    "telephone": BUSINESS_PHONE,
    "areaServed": BUSINESS_AREA_SERVED,
    "sameAs": BUSINESS_SAME_AS,
    "priceRange": "€€",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "minPrice": 490,
        "priceCurrency": "EUR",
      },
    },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${siteUrl}/${locale}/${pageSlug}#webpage`,
          "url": `${siteUrl}/${locale}/${pageSlug}`,
          "name": isFr ? "Création de landing page à Nice" : "Landing Page Creation in Nice",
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
              ? 'Création de landing page à Nice'
              : 'Landing Page Creation in Nice'}
          </h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-2xl">
            {isFr
              ? "Killian Colla, développeur web freelance à Nice, crée des landing pages optimisées pour la conversion à partir de 490 €, livrées en 3 à 7 jours ouvrés, pour les artisans, coaches et TPE des Alpes-Maritimes souhaitant convertir leurs campagnes Google Ads ou Meta Ads en leads qualifiés."
              : "Killian Colla, freelance web developer in Nice, builds conversion-optimised landing pages from €490, delivered in 3 to 7 business days, for local businesses and independent professionals across the Alpes-Maritimes looking to turn their Google Ads or Meta Ads campaigns into qualified leads."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {isFr ? 'Devis gratuit sous 24h' : 'Free quote within 24h'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/booking`}
              className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              {isFr ? 'Réserver un appel' : 'Book a call'}
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="prose-blog">
          {isFr ? (
            <>
              <h2>Pour qui est une landing page ?</h2>
              <p>
                Une landing page est taillée pour toute activité locale qui a besoin de
                convertir un visiteur en prospect ou en client. Elle est particulièrement
                efficace pour :
              </p>
              <ul>
                <li>
                  <strong>Les campagnes publicitaires</strong> — Google Ads, Meta Ads,
                  LinkedIn Ads : votre page d&apos;atterrissage doit être en phase avec
                  votre annonce et pousser à l&apos;action
                </li>
                <li>
                  <strong>La génération de leads</strong> — artisans (plombiers,
                  électriciens, peintres) à Nice, Antibes, Cannes, Cagnes-sur-Mer ou
                  Saint-Laurent-du-Var qui veulent recevoir des demandes de devis
                </li>
                <li>
                  <strong>Les coaches et thérapeutes</strong> — pour promouvoir une
                  formation, un programme ou un rendez-vous de découverte
                </li>
                <li>
                  <strong>Les TPE et indépendants</strong> — pour le lancement d&apos;un
                  nouveau service, une offre promotionnelle ou un événement
                </li>
                <li>
                  <strong>Les agences et consultants de Monaco, Menton, Grasse</strong> —
                  pour des offres spécifiques nécessitant une page dédiée
                </li>
              </ul>

              <h2>Ce qu&apos;inclut votre landing page</h2>
              <p>
                <strong>Copywriting et structure</strong> — Je vous accompagne dans la
                rédaction des textes : accroche, proposition de valeur, arguments, preuves
                sociales et appel à l&apos;action. La structure suit les meilleures
                pratiques de conversion (AIDA, Problem-Agitate-Solve).
              </p>
              <p>
                <strong>Design sur mesure</strong> — Interface épurée, cohérente avec votre
                identité visuelle, pensée pour guider l&apos;œil vers le formulaire ou le
                bouton d&apos;action.
              </p>
              <p>
                <strong>Optimisation mobile</strong> — Plus de 70% des clics sur les
                annonces locales viennent de smartphones. Votre page sera parfaitement
                lisible et rapide sur tous les appareils.
              </p>
              <p>
                <strong>Performance et vitesse</strong> — Score Google PageSpeed supérieur
                à 90/100. Une page lente coûte des conversions — et de l&apos;argent en
                budget publicitaire gaspillé.
              </p>
              <p>
                <strong>SEO de base</strong> — Balises title, meta description, structure
                H1/H2, URL propre et données structurées Schema.org pour une éventuelle
                indexation organique.
              </p>
              <p>
                <strong>Tracking GA4 et événements de conversion</strong> — Configuration
                de Google Analytics 4, suivi des formulaires soumis, des clics sur les
                boutons d&apos;appel et des micro-conversions. Vous saurez exactement ce qui
                génère vos leads.
              </p>
              <p>
                <strong>Formulaire de contact ou formulaire de devis</strong> — Les
                demandes arrivent directement dans votre boîte mail en temps réel.
              </p>

              <h2>Processus et délais</h2>
              <ol>
                <li>
                  <strong>Appel découverte (30 min)</strong> — On définit votre cible, votre
                  offre, les mots-clés de votre campagne et les objectifs de conversion
                </li>
                <li>
                  <strong>Devis sous 24h</strong> — Proposition détaillée avec périmètre et
                  tarif
                </li>
                <li>
                  <strong>Design et développement (3–7 jours)</strong> — Conception de la
                  page avec vos retours à chaque étape
                </li>
                <li>
                  <strong>Mise en ligne et tracking</strong> — Installation du pixel Meta ou
                  du tag Google Ads, configuration GA4 et événements de conversion
                </li>
                <li>
                  <strong>Test et optimisation</strong> — Vérification sur tous les
                  appareils, test des formulaires, validation du tracking
                </li>
              </ol>

              <div className="not-prose mb-4">
                <GoogleReviews locale={locale} />
              </div>
              <h2>Tarifs – Création de landing page à Nice</h2>
              <p>Deux formules adaptées à votre objectif et à votre budget :</p>

              <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                {/* Card 1 */}
                <div className="rounded-sm border border-border bg-card p-6 flex flex-col gap-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Landing page essentielle</p>
                  <p className="text-3xl font-bold">À partir de <span className="text-primary">490 €</span></p>
                  <p className="text-xs text-muted-foreground">TVA non applicable, art. 293 B du CGI</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Design sur mesure responsive</li>
                    <li>✓ Intégration et mise en ligne</li>
                    <li>✓ Optimisation vitesse + SEO de base</li>
                    <li>✓ Formulaire ou bouton de prise de contact</li>
                    <li>✓ Suivi GA4 des conversions</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Livraison : 3 à 7 jours ouvrés</p>
                </div>

                {/* Card 2 */}
                <div className="rounded-sm border border-primary/40 bg-primary/5 p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Landing page performance</p>
                    <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Le plus complet</span>
                  </div>
                  <p className="text-3xl font-bold">À partir de <span className="text-primary">1 200 €</span></p>
                  <p className="text-xs text-muted-foreground">TVA non applicable, art. 293 B du CGI</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Tout ce qui est inclus dans Essentielle</li>
                    <li>✓ Copywriting complet (accroches, arguments, CTA)</li>
                    <li>✓ Pixels et événements Google Ads / Meta Ads</li>
                    <li>✓ 1 round d&apos;optimisation après 30 jours de campagne</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Livraison : 3 à 7 jours ouvrés</p>
                </div>
              </div>

              <p className="not-prose text-sm text-muted-foreground">
                Devis gratuit sous 24h —{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">me contacter</Link>
                {' '}ou{' '}
                <Link href={`/${locale}/booking`} className="text-primary underline hover:opacity-80">réserver un appel</Link>.
              </p>

              <h2>FAQ – Création de landing page à Nice</h2>

              <h3>Quelle est la différence entre une landing page et un site vitrine ?</h3>
              <p>
                Un site vitrine présente l&apos;ensemble de votre activité (plusieurs pages :
                accueil, services, à propos, contact). Une landing page est une page unique
                avec un seul objectif : convertir le visiteur. Pas de menu de navigation,
                pas de liens parasites — juste votre offre et un appel à l&apos;action.
              </p>

              <h3>Peut-on connecter la landing page à une campagne Google Ads ?</h3>
              <p>
                Oui, c&apos;est l&apos;usage principal. Je configure le tag Google Ads et
                les événements de conversion pour que chaque formulaire soumis ou appel
                téléphonique remonte dans votre compte Google Ads. Vous pouvez ainsi
                calculer votre coût par lead et optimiser vos enchères.
              </p>

              <h3>Est-ce qu&apos;une landing page est indexée sur Google ?</h3>
              <p>
                Une landing page peut être indexée si elle répond à une intention de
                recherche. Je l&apos;optimise avec les balises SEO de base. Si votre
                objectif est uniquement publicitaire, vous pouvez aussi choisir de
                la désindexer (noindex) pour ne pas diluer votre budget.
              </p>

              <h3>Combien de temps faut-il pour créer une landing page ?</h3>
              <p>
                En général 3 à 7 jours ouvrés après validation du devis, selon la
                complexité du design et la disponibilité des contenus (textes, photos).
                Pour les projets urgents (campagne à lancer rapidement), contactez-moi
                directement.
              </p>

              <h3>Peut-on faire des tests A/B sur la landing page ?</h3>
              <p>
                Oui. Sur demande, je peux créer deux versions de votre page (variante A et
                variante B) avec des accroches ou des CTA différents, puis configurer un
                test A/B via Google Optimize ou une solution équivalente pour identifier la
                version la plus performante.
              </p>

              <h3>La landing page est-elle hébergée par vous ou livrable ?</h3>
              <p>
                Les deux options sont possibles. Je peux héberger la page sur mon
                infrastructure (Vercel) avec votre domaine ou sous-domaine, ou vous livrer
                le code source pour l&apos;intégrer dans votre environnement existant.
              </p>

              <h2>Services associés</h2>
              <p>Votre projet nécessite plus qu&apos;une landing page ?</p>
              <ul>
                <li>
                  <Link href={`/${locale}/creation-site-vitrine-nice`} className="text-primary underline hover:opacity-80">
                    Création de site vitrine à Nice
                  </Link>{' '}
                  — pour présenter l&apos;ensemble de votre activité en ligne
                </li>
                <li>
                  <Link href={`/${locale}/site-e-commerce-nice`} className="text-primary underline hover:opacity-80">
                    Création de site e-commerce à Nice
                  </Link>{' '}
                  — pour vendre vos produits directement en ligne
                </li>
                <li>
                  <Link href={`/${locale}/refonte-optimisation-site-web`} className="text-primary underline hover:opacity-80">
                    Refonte & optimisation SEO
                  </Link>{' '}
                  — pour améliorer un site existant et son référencement
                </li>
              </ul>
            </>
          ) : (
            <>
              <h2>Who is a landing page for?</h2>
              <p>
                A landing page is designed for any local business that needs to convert
                visitors into leads or customers. It is especially effective for:
              </p>
              <ul>
                <li>
                  <strong>Ad campaigns</strong> — Google Ads, Meta Ads, LinkedIn Ads: your
                  landing page must match your ad and drive action
                </li>
                <li>
                  <strong>Lead generation</strong> — tradespeople (plumbers, electricians,
                  painters) in Nice, Antibes, Cannes, Cagnes-sur-Mer or
                  Saint-Laurent-du-Var looking to receive quote requests
                </li>
                <li>
                  <strong>Coaches and therapists</strong> — to promote a programme,
                  training course or discovery session
                </li>
                <li>
                  <strong>Small businesses and freelancers</strong> — for new service
                  launches, promotional offers or events
                </li>
                <li>
                  <strong>Agencies and consultants in Monaco, Menton, Grasse</strong> —
                  for specific offers requiring a dedicated page
                </li>
              </ul>

              <h2>What&apos;s included in your landing page</h2>
              <p>
                <strong>Copywriting and structure</strong> — I help you write the copy:
                headline, value proposition, arguments, social proof and call to action.
                The structure follows conversion best practices (AIDA, PAS).
              </p>
              <p>
                <strong>Custom design</strong> — Clean interface, aligned with your brand,
                designed to guide the eye toward the form or action button.
              </p>
              <p>
                <strong>Mobile optimization</strong> — Over 70% of local ad clicks come
                from smartphones. Your page will be fast and perfectly readable on all
                devices.
              </p>
              <p>
                <strong>Performance and speed</strong> — Google PageSpeed score above
                90/100. A slow page costs conversions — and wasted ad budget.
              </p>
              <p>
                <strong>Basic SEO</strong> — Title tag, meta description, H1/H2 structure,
                clean URL and Schema.org structured data for potential organic indexing.
              </p>
              <p>
                <strong>GA4 tracking and conversion events</strong> — Google Analytics 4
                setup, form submission tracking, call button clicks and
                micro-conversions. You&apos;ll know exactly what generates your leads.
              </p>
              <p>
                <strong>Contact or quote form</strong> — Requests arrive directly in your
                inbox in real time.
              </p>

              <h2>Process and timeline</h2>
              <ol>
                <li>
                  <strong>Discovery call (30 min)</strong> — We define your target
                  audience, offer, campaign keywords and conversion goals
                </li>
                <li>
                  <strong>Quote within 24h</strong> — Detailed proposal with scope and
                  pricing
                </li>
                <li>
                  <strong>Design and development (3–7 days)</strong> — Page built with
                  your feedback at each step
                </li>
                <li>
                  <strong>Go live and tracking setup</strong> — Meta pixel or Google Ads
                  tag installation, GA4 and conversion events configured
                </li>
                <li>
                  <strong>Testing and optimization</strong> — Cross-device testing, form
                  validation, tracking verification
                </li>
              </ol>

              <div className="not-prose mb-4">
                <GoogleReviews locale={locale} />
              </div>
              <h2>Pricing – Landing page creation in Nice</h2>
              <p>Two packages tailored to your goal and budget:</p>

              <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                {/* Card 1 */}
                <div className="rounded-sm border border-border bg-card p-6 flex flex-col gap-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Essential landing page</p>
                  <p className="text-3xl font-bold">From <span className="text-primary">€490</span></p>
                  <p className="text-xs text-muted-foreground">VAT not applicable (French micro-enterprise)</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Custom responsive design</li>
                    <li>✓ Integration and deployment</li>
                    <li>✓ Speed optimisation + basic SEO</li>
                    <li>✓ Contact form or action button</li>
                    <li>✓ GA4 conversion tracking</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Delivery: 3 to 7 business days</p>
                </div>

                {/* Card 2 */}
                <div className="rounded-sm border border-primary/40 bg-primary/5 p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Performance landing page</p>
                    <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Most complete</span>
                  </div>
                  <p className="text-3xl font-bold">From <span className="text-primary">€1,200</span></p>
                  <p className="text-xs text-muted-foreground">VAT not applicable (French micro-enterprise)</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Everything in Essential</li>
                    <li>✓ Full copywriting (headlines, arguments, CTAs)</li>
                    <li>✓ Google Ads / Meta Ads pixels and events</li>
                    <li>✓ 1 optimisation round after 30 days of campaign</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Delivery: 3 to 7 business days</p>
                </div>
              </div>

              <p className="not-prose text-sm text-muted-foreground">
                Free quote within 24h —{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">contact me</Link>
                {' '}or{' '}
                <Link href={`/${locale}/booking`} className="text-primary underline hover:opacity-80">book a call</Link>.
              </p>

              <h2>FAQ – Landing page creation in Nice</h2>

              <h3>What is the difference between a landing page and a showcase website?</h3>
              <p>
                A showcase website presents your entire business across multiple pages
                (home, services, about, contact). A landing page is a single page with one
                goal: converting the visitor. No navigation menu, no distracting links —
                just your offer and a call to action.
              </p>

              <h3>Can the landing page be connected to a Google Ads campaign?</h3>
              <p>
                Yes, that&apos;s the primary use case. I configure the Google Ads tag and
                conversion events so every form submission or phone call is tracked in your
                Google Ads account. This lets you calculate your cost per lead and optimize
                your bids.
              </p>

              <h3>Will the landing page be indexed by Google?</h3>
              <p>
                A landing page can be indexed if it targets a relevant search intent. I
                optimize it with basic SEO tags. If your goal is purely paid advertising,
                you can also choose to noindex it to keep your budget focused.
              </p>

              <h3>How long does it take to build a landing page?</h3>
              <p>
                Generally 3 to 7 business days after quote approval, depending on design
                complexity and content availability. For urgent projects (campaign launching
                soon), contact me directly.
              </p>

              <h3>Can we run A/B tests on the landing page?</h3>
              <p>
                Yes. On request, I can create two versions of your page (variant A and
                variant B) with different headlines or CTAs, then configure an A/B test via
                Google Optimize or an equivalent tool to identify the best-performing
                version.
              </p>

              <h3>Is the landing page hosted by you or delivered as code?</h3>
              <p>
                Both options are available. I can host the page on my infrastructure
                (Vercel) with your domain or subdomain, or deliver the source code for you
                to integrate into your existing environment.
              </p>

              <h2>Related services</h2>
              <p>Your project needs more than a landing page?</p>
              <ul>
                <li>
                  <Link href={`/${locale}/creation-site-vitrine-nice`} className="text-primary underline hover:opacity-80">
                    Showcase website creation in Nice
                  </Link>{' '}
                  — to present your full business online
                </li>
                <li>
                  <Link href={`/${locale}/site-e-commerce-nice`} className="text-primary underline hover:opacity-80">
                    E-commerce website creation in Nice
                  </Link>{' '}
                  — to sell your products directly online
                </li>
                <li>
                  <Link href={`/${locale}/refonte-optimisation-site-web`} className="text-primary underline hover:opacity-80">
                    Website redesign & SEO optimization
                  </Link>{' '}
                  — to improve an existing site and its rankings
                </li>
              </ul>
            </>
          )}
        </div>
      </section>

      {/* Réalisations */}
      {(() => {
        const featured = projects.filter(p => ['lecourrierdesterritoires', 'justdubaiconciergerie', 'qovery'].includes(p.code));
        return (
          <section className="max-w-3xl mx-auto px-6 pb-12">
            <h2 className="text-xl font-bold mb-6">{isFr ? 'Réalisations' : 'Portfolio'}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {featured.map(p => {
                const firstImg = p.media.find((m: { type: string; src: string; alt: string }) => m.type === 'image');
                return (
                  <div key={p.code} className="rounded-sm border border-border bg-card overflow-hidden flex flex-col">
                    {firstImg && (
                      <div className="relative w-full aspect-video bg-muted">
                        <Image
                          src={`/${firstImg.src}`}
                          alt={firstImg.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="p-4 flex flex-col gap-1">
                      <p className="font-semibold text-sm">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.techno.join(', ')}</p>
                      {p.link && (
                        <Link href={p.link} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:opacity-80 transition-opacity mt-1 inline-flex items-center gap-1">
                          {isFr ? 'Voir le site' : 'View site'} <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}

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
              {isFr ? 'Votre projet' : 'Your project'}
            </p>
            <p className="text-2xl font-bold mb-2">
              {isFr ? 'Une landing page à Nice ?' : 'A landing page in Nice?'}
            </p>
            <p className="text-muted-foreground text-sm mb-6 max-w-md">
              {isFr
                ? 'Je suis développeur web freelance basé dans les Alpes-Maritimes. Devis gratuit sous 24h, page livrée en 3 à 7 jours.'
                : 'Freelance web developer based in Nice. Free quote within 24h, page delivered in 3 to 7 days.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {isFr ? 'Discutons de votre projet' : "Let's discuss your project"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/${locale}/booking`}
                className="inline-flex items-center gap-2 border border-primary/40 text-primary px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-primary/5 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                {isFr ? 'Réserver un appel' : 'Book a call'}
              </Link>
              <a
                href={BUSINESS_PHONE_HREF}
                className="inline-flex items-center gap-2 border border-border px-6 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
