import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Calendar, Phone } from 'lucide-react';
import { BUSINESS_PHONE, BUSINESS_AREA_SERVED, BUSINESS_SAME_AS, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from '@/lib/seo/business';
import GoogleReviews from '@/components/GoogleReviews';
import { getBlogPosts } from '@/lib/blog';
import { serviceRelatedSlugs } from '@/lib/relatedArticles';

const siteUrl = 'https://www.killian-colla.com';
const pageSlug = 'site-e-commerce-nice';

export async function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const title = isFr
    ? 'Création de site e-commerce à Nice | Killian Colla'
    : 'E-commerce Website Developer in Nice – Killian Colla';
  const description = isFr
    ? "Création de boutique en ligne à Nice. E-commerce sur mesure (Stripe, Shopify) pour commerçants des Alpes-Maritimes. Devis gratuit sous 24h."
    : 'E-commerce website creation in Nice. Custom online stores with Stripe or Shopify for businesses across the French Riviera. Free quote within 24h.';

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

export default async function SiteECommerceNicePage(
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const allPosts = getBlogPosts(locale);
  const bySlug = new Map(allPosts.map(p => [p.slug, p]));
  const relatedPosts = (serviceRelatedSlugs[pageSlug]?.[locale as 'fr' | 'en'] ?? [])
    .map(s => bySlug.get(s)).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Killian Colla – Développeur E-commerce Freelance",
    "description": isFr
      ? "Création de boutiques en ligne à Nice et sur la Côte d'Azur pour commerçants et créateurs."
      : "E-commerce website creation in Nice and on the French Riviera for merchants and creators.",
    "url": `${siteUrl}/${locale}/${pageSlug}`,
    "image": `${siteUrl}/og-image.png`,
    "telephone": BUSINESS_PHONE,
    "areaServed": BUSINESS_AREA_SERVED,
    "sameAs": BUSINESS_SAME_AS,
    "priceRange": "€€€",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "minPrice": 2000,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${siteUrl}/${locale}/${pageSlug}#webpage`,
          "url": `${siteUrl}/${locale}/${pageSlug}`,
          "name": isFr ? "Création de site e-commerce à Nice" : "E-commerce Website Creation in Nice",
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
              ? 'Création de site e-commerce à Nice'
              : 'E-commerce Website Creation in Nice'}
          </h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-2xl">
            {isFr
              ? "Killian Colla, développeur web freelance à Nice, crée des boutiques en ligne sur mesure et sécurisées pour les commerçants et créateurs des Alpes-Maritimes à partir de 2 000 €, avec intégration Stripe, design responsive et SEO e-commerce inclus."
              : "Killian Colla, freelance web developer in Nice, builds custom, secure e-commerce stores for businesses and creators across the Alpes-Maritimes from €2,000, with Stripe integration, responsive design and e-commerce SEO included."}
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
              <h2>Pourquoi créer une boutique en ligne dans le 06 ?</h2>
              <p>
                Le commerce en ligne ne cesse de croître : en France, plus de 42 millions
                de consommateurs achètent sur internet. Pour les commerçants de Nice,
                Cannes, Antibes ou ailleurs dans les Alpes-Maritimes, une boutique en ligne
                permet de :
              </p>
              <ul>
                <li>
                  Vendre 24h/24, 7j/7, même quand votre boutique physique est fermée
                </li>
                <li>
                  Toucher des clients au-delà du département ou de la région PACA
                </li>
                <li>Réduire les coûts liés aux points de vente physiques</li>
                <li>
                  Gérer votre stock et vos commandes depuis un tableau de bord centralisé
                </li>
              </ul>

              <h2>Ce qu&apos;inclut votre site e-commerce</h2>
              <p>
                <strong>Catalogue produits</strong> — Fiches produits optimisées SEO,
                gestion des variantes (tailles, couleurs), galerie photo, descriptions.
              </p>
              <p>
                <strong>Panier et tunnel d&apos;achat</strong> — Expérience d&apos;achat
                fluide et optimisée pour maximiser le taux de conversion.
              </p>
              <p>
                <strong>Paiement sécurisé</strong> — Intégration Stripe pour les cartes
                bancaires, Apple Pay, Google Pay. Paiements 3D Secure, factures
                automatiques.
              </p>
              <p>
                <strong>Gestion des commandes</strong> — Tableau de bord pour suivre vos
                commandes, gérer les retours, mettre à jour les stocks.
              </p>
              <p>
                <strong>SEO e-commerce</strong> — Structure optimisée pour le référencement
                : URLs propres, métadonnées produits, Schema.org Product, sitemap XML
                automatique.
              </p>
              <p>
                <strong>Design responsive</strong> — Votre boutique est parfaitement
                utilisable sur mobile et tablette.
              </p>

              <h2>Quelles technologies pour votre e-commerce ?</h2>
              <p>
                <strong>Next.js + Stripe</strong> (recommandé pour les boutiques sur
                mesure) — Développement entièrement personnalisé, performances maximales,
                contrôle total. Idéal si vous avez des besoins spécifiques (location,
                réservation, produits configurables).
              </p>
              <p>
                <strong>Shopify</strong> (idéal pour démarrer rapidement) — Solution clé en
                main, gestion simplifiée, centaines d&apos;apps. Idéal pour les boutiques
                classiques avec un catalogue de produits standard.
              </p>

              <h2>Pour quel type de boutique ?</h2>
              <ul>
                <li>
                  Artisans et créateurs vendant des produits faits main (poterie, bijoux,
                  textile…) dans les Alpes-Maritimes
                </li>
                <li>
                  Commerçants de Nice, Cannes, Antibes ou Monaco souhaitant digitaliser
                  leur activité
                </li>
                <li>
                  Producteurs locaux (vins, huiles, produits régionaux de la Côte
                  d&apos;Azur)
                </li>
                <li>Boutiques de mode, décoration, accessoires</li>
                <li>
                  Marques locales souhaitant vendre directement sans marketplace
                </li>
              </ul>

              <div className="not-prose mb-4">
                <GoogleReviews locale={locale} />
              </div>
              <h2>Tarifs e-commerce</h2>

              <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                <div className="rounded-sm border border-border bg-card p-6 flex flex-col gap-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Boutique simple</p>
                  <p className="text-3xl font-bold">À partir de <span className="text-primary">2 000 €</span></p>
                  <p className="text-xs text-muted-foreground">TVA non applicable, art. 293 B du CGI</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Moins de 50 produits</li>
                    <li>✓ Paiement Stripe (CB, Apple Pay, Google Pay)</li>
                    <li>✓ Design responsive sur mesure</li>
                    <li>✓ SEO produits de base</li>
                    <li>✓ Tableau de bord commandes</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Livraison : 4 à 8 semaines</p>
                </div>

                <div className="rounded-sm border border-primary/40 bg-primary/5 p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Boutique avancée</p>
                    <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Le plus complet</span>
                  </div>
                  <p className="text-3xl font-bold">À partir de <span className="text-primary">3 500 €</span></p>
                  <p className="text-xs text-muted-foreground">TVA non applicable, art. 293 B du CGI</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Shopify personnalisé ou catalogue étendu</li>
                    <li>✓ SEO approfondi (catégories, maillage)</li>
                    <li>✓ Intégrations avancées</li>
                    <li>✓ GA4 e-commerce + suivi des conversions</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Livraison : 4 à 8 semaines</p>
                </div>
              </div>

              <p className="not-prose text-sm text-muted-foreground">
                E-commerce sur mesure (abonnements, configurateurs) : sur devis. Devis gratuit sous 24h —{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">me contacter</Link>
                {' '}ou{' '}
                <Link href={`/${locale}/booking`} className="text-primary underline hover:opacity-80">réserver un appel</Link>.
              </p>

              <h2>Services associés</h2>
              <p>
                Besoin d&apos;autres services web pour votre activité en Alpes-Maritimes ?
              </p>
              <ul>
                <li>
                  <Link href={`/${locale}/creation-landing-page-nice`} className="text-primary underline hover:opacity-80">
                    Création de landing page à Nice
                  </Link>{' '}
                  — pour convertir vos campagnes publicitaires en leads
                </li>
                <li>
                  <Link href={`/${locale}/creation-site-vitrine-nice`} className="text-primary underline hover:opacity-80">
                    Création de site vitrine à Nice
                  </Link>{' '}
                  — pour présenter votre activité sans boutique en ligne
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
              <h2>What&apos;s included in your e-commerce site</h2>
              <ul>
                <li>
                  <strong>Product catalog</strong> with SEO-optimized product pages
                </li>
                <li>
                  <strong>Shopping cart and checkout</strong> optimized for conversions
                </li>
                <li>
                  <strong>Secure payment</strong> via Stripe (cards, Apple Pay, Google Pay)
                </li>
                <li>
                  <strong>Order management</strong> dashboard
                </li>
                <li>
                  <strong>SEO optimization</strong> for product pages and categories
                </li>
                <li>
                  <strong>Mobile-first</strong> design
                </li>
              </ul>

              <h2>Technologies</h2>
              <p>
                <strong>Next.js + Stripe</strong> for fully custom stores with maximum
                performance and control.
              </p>
              <p>
                <strong>Shopify</strong> for quick launch with standard catalog management.
              </p>

              <div className="not-prose mb-4">
                <GoogleReviews locale={locale} />
              </div>
              <h2>Pricing</h2>

              <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                <div className="rounded-sm border border-border bg-card p-6 flex flex-col gap-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Simple store</p>
                  <p className="text-3xl font-bold">From <span className="text-primary">€2,000</span></p>
                  <p className="text-xs text-muted-foreground">VAT not applicable (French micro-enterprise)</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Under 50 products</li>
                    <li>✓ Stripe payments (cards, Apple Pay, Google Pay)</li>
                    <li>✓ Custom responsive design</li>
                    <li>✓ Basic product SEO</li>
                    <li>✓ Order management dashboard</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Delivery: 4 to 8 weeks</p>
                </div>

                <div className="rounded-sm border border-primary/40 bg-primary/5 p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Advanced store</p>
                    <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Most complete</span>
                  </div>
                  <p className="text-3xl font-bold">From <span className="text-primary">€3,500</span></p>
                  <p className="text-xs text-muted-foreground">VAT not applicable (French micro-enterprise)</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Custom Shopify or extended catalog</li>
                    <li>✓ Deep SEO (categories, internal linking)</li>
                    <li>✓ Advanced integrations</li>
                    <li>✓ GA4 e-commerce + conversion tracking</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">Delivery: 4 to 8 weeks</p>
                </div>
              </div>

              <p className="not-prose text-sm text-muted-foreground">
                Custom e-commerce (subscriptions, configurators): quote on request. Free quote within 24h —{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">contact me</Link>
                {' '}or{' '}
                <Link href={`/${locale}/booking`} className="text-primary underline hover:opacity-80">book a call</Link>.
              </p>

              <h2>Related services</h2>
              <ul>
                <li>
                  <Link href={`/${locale}/creation-landing-page-nice`} className="text-primary underline hover:opacity-80">
                    Landing page creation in Nice
                  </Link>{' '}
                  — to convert your ad campaigns into leads
                </li>
                <li>
                  <Link href={`/${locale}/creation-site-vitrine-nice`} className="text-primary underline hover:opacity-80">
                    Showcase website creation in Nice
                  </Link>{' '}
                  — to present your business without an online store
                </li>
                <li>
                  <Link href={`/${locale}/refonte-optimisation-site-web`} className="text-primary underline hover:opacity-80">
                    Website redesign & SEO optimization
                  </Link>{' '}
                  — to improve an existing site and its local rankings
                </li>
              </ul>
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
              {isFr ? 'Votre projet' : 'Your project'}
            </p>
            <p className="text-2xl font-bold mb-2">
              {isFr ? 'Une boutique en ligne à Nice ?' : 'An online store in Nice?'}
            </p>
            <p className="text-muted-foreground text-sm mb-6 max-w-md">
              {isFr
                ? 'Je suis développeur e-commerce freelance basé dans les Alpes-Maritimes. Discutons de votre projet, devis gratuit sous 24h.'
                : "Freelance e-commerce developer based in Nice, France. Let's discuss your project — free quote within 24h."}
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
